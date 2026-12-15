import { BATTLE, PERK, PERK_EMOJI, STORAGE_KEYS, SUPER, SUPER_EMOJI } from '@/constants';
import type { BossDefinition, BossKey, BossMove, PerkKey, SuperKey } from '@/constants';
import { fill, prefersReducedMotion, readNumber, required, sparkle, writeNumber } from './shared';
import type { PlaygroundText } from './shared';
import { createMusic } from './music';
import { createSound } from './sound';
import { loadStats, recordStats } from './stats';

type Action = 'attack' | 'defend' | 'heal' | 'special' | 'super';
type Phase = 'ready' | 'fight' | 'lost' | 'won';
type QuizResult = 'correct' | 'wrong' | 'timeout' | 'skipped';
interface QuizOutcome {
  result: QuizResult;
  /** Answered right within PERK.FAST_SECONDS. */
  fast: boolean;
  /** Whole seconds left on the clock when the player answered. */
  secondsLeft: number;
}

/** Extra rules for one Commit or Refactor, from skills and super skills. */
interface DamageMods {
  /** The multiplier of this critical hit, when it is one. */
  critical?: number;
  fast?: boolean;
  /** Extra base damage (JIT). */
  base?: number;
  /** Flat damage added after every multiplier (Relentless CI/CD). */
  flat?: number;
  /** Ignores the shield and the repeat penalty (Atomic deploy). */
  atomic?: boolean;
  /** Ignores the shield (Reverse engineering). */
  pierce?: boolean;
  /** Hits twice and ignores the repeat penalty (Multithreading). */
  double?: boolean;
  /** ×CAFFEINE_MULTIPLIER (Caffeine overdose). */
  caffeine?: boolean;
}

const ACTIONS: readonly Action[] = ['attack', 'defend', 'heal', 'special', 'super'];
const SUPERS = Object.keys(SUPER_EMOJI) as SuperKey[];

function isAction(value: string | undefined): value is Action {
  return (ACTIONS as readonly (string | undefined)[]).includes(value);
}

type FloatTone = 'damage' | 'heal' | 'info' | 'bonus' | 'critical';

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** What the player has when a run starts; a boss's checkpoint starts from here. */
const freshCheckpoint = () => ({
  playerHp: BATTLE.PLAYER_HP as number,
  healsLeft: BATTLE.HEALS_PER_RUN as number,
  secondChancesLeft: 0,
  backupUsed: false,
});

const isBig = (move: BossMove) => (move.kind === 'hit' || move.kind === 'drain') && move.power >= BATTLE.BIG_HIT;

function shake(element: HTMLElement) {
  if (prefersReducedMotion()) return;
  element.classList.remove('shake');
  void element.offsetWidth;
  element.classList.add('shake');
}

/** A number that floats up from a fighter: damage, healing or a status. */
function floatText(target: HTMLElement, value: string, tone: FloatTone) {
  const node = document.createElement('span');
  node.className = `float ${tone}`;
  node.textContent = value;
  node.setAttribute('aria-hidden', 'true');
  target.appendChild(node);
  window.setTimeout(() => node.remove(), 1100);
}

/**
 * Boss Rush: a turn-based fight against three bosses with fixed, repeating
 * patterns and one passive each. Commit and Refactor open a timed question
 * that multiplies the damage when answered right; a streak of right answers
 * ends in a critical hit. Writing tests blocks a hit but heals the boss a bit. The rules here must match
 * the balance simulation described in src/constants/playground.ts.
 */
export function setUpBattle(root: HTMLElement, text: PlaygroundText) {
  const t = text.battle;
  const mult = BATTLE.QUIZ_MULTIPLIER;
  const critical = BATTLE.CRITICAL_MULTIPLIER;
  const comboLength = BATTLE.COMBO_LENGTH;
  const gainPercent = BATTLE.BLOCK_BOSS_GAIN * 100;
  const arena = required<HTMLElement>(root, '[data-arena]');
  const intro = required<HTMLElement>(root, '[data-intro]');
  const startButton = required<HTMLButtonElement>(root, '[data-battle-start]');
  const restartButton = required<HTMLButtonElement>(root, '[data-battle-restart]');
  const statValues = Array.from(root.querySelectorAll<HTMLElement>('[data-stat-value]'));
  const bossLabel = required<HTMLElement>(root, '[data-boss-label]');
  const bossName = required<HTMLElement>(root, '[data-boss-name]');
  const bossQuote = required<HTMLElement>(root, '[data-boss-quote]');
  const bossSprite = required<HTMLElement>(root, '[data-boss-sprite]');
  const bossBar = required<HTMLElement>(root, '[data-boss-bar]');
  const bossHpText = required<HTMLElement>(root, '[data-boss-hp]');
  const passiveText = required<HTMLElement>(root, '[data-passive]');
  const topicText = required<HTMLElement>(root, '[data-topic]');
  const playerSprite = required<HTMLElement>(root, '[data-player-sprite]');
  const playerBar = required<HTMLElement>(root, '[data-player-bar]');
  const playerHpText = required<HTMLElement>(root, '[data-player-hp]');
  const nextMove = required<HTMLElement>(root, '[data-next]');
  const comboBox = required<HTMLElement>(root, '[data-combo]');
  const comboDots = required<HTMLElement>(root, '[data-combo-dots]');
  const comboText = required<HTMLElement>(root, '[data-combo-text]');
  const coach = required<HTMLElement>(root, '[data-coach]');
  const log = required<HTMLElement>(root, '[data-log]');
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-action]'));
  const dialog = required<HTMLDialogElement>(root, '[data-quiz]');
  const quizTitle = required<HTMLElement>(dialog, '[data-quiz-title]');
  const quizPrompt = required<HTMLElement>(dialog, '[data-quiz-prompt]');
  const quizQuestion = required<HTMLElement>(dialog, '[data-quiz-question]');
  const quizOptions = required<HTMLElement>(dialog, '[data-quiz-options]');
  const quizTimer = required<HTMLElement>(dialog, '[data-quiz-timer]');
  const quizSeconds = required<HTMLElement>(dialog, '[data-quiz-seconds]');
  const quizFeedback = required<HTMLElement>(dialog, '[data-quiz-feedback]');
  const quizSkip = required<HTMLButtonElement>(dialog, '[data-quiz-skip]');
  const perkDialog = required<HTMLDialogElement>(root, '[data-perk]');
  const perkIntro = required<HTMLElement>(perkDialog, '[data-perk-intro]');
  const perkOptions = required<HTMLElement>(perkDialog, '[data-perk-options]');
  const skillsList = required<HTMLElement>(root, '[data-skills]');
  const soundToggle = required<HTMLButtonElement>(root, '[data-sound-toggle]');
  const soundIcon = required<HTMLElement>(root, '[data-sound-icon]');

  // Sound is on unless the player turned it off on an earlier visit.
  let soundOn = readNumber(STORAGE_KEYS.BOSS_RUSH_SOUND) !== 0;
  const sound = createSound(() => soundOn);
  // Claude Code's fight has its own soundtrack; it follows the same sound toggle.
  const music = createMusic(
    () => sound.output(),
    () => soundOn,
  );
  const syncMusic = () => {
    const wanted = soundOn && phase === 'fight' && boss() === BATTLE.EXTRA_BOSS && !document.hidden;
    if (wanted) music.start();
    else music.stop();
  };
  document.addEventListener('visibilitychange', () => syncMusic());
  function renderSoundToggle() {
    const label = soundOn ? t.soundOn : t.soundOff;
    soundToggle.setAttribute('aria-pressed', String(soundOn));
    soundToggle.setAttribute('aria-label', label);
    soundToggle.title = label;
    soundIcon.textContent = soundOn ? '🔊' : '🔇';
  }
  soundToggle.addEventListener('click', () => {
    soundOn = !soundOn;
    writeNumber(STORAGE_KEYS.BOSS_RUSH_SOUND, soundOn ? 1 : 0);
    renderSoundToggle();
    syncMusic();
    sound.play('quizOpen');
  });
  renderSoundToggle();

  let phase: Phase = 'ready';
  let bossIndex = 0;
  let bossHp = 0;
  let playerHp: number = BATTLE.PLAYER_HP;
  let moveIndex = 0;
  let healsLeft: number = BATTLE.HEALS_PER_RUN;
  let cooldown = 0;
  let defending = false;
  let lastAction: Action | null = null;
  // Right answers in a row; reaching COMBO_LENGTH makes that attack critical.
  let streak = 0;
  let turns = 0;
  let turnsThisBoss = 0;
  let busy = false;
  // Skills picked this run (at most one per beaten boss) and their one-time resources.
  let perks: PerkKey[] = [];
  let secondChancesLeft = 0;
  let backupUsed = false;
  let streakSavesLeft = 0;
  // Test suite / TDD: the next Commit or Refactor after a block hits harder.
  let primed = false;
  let tddPrimed = false;
  // Feature flag: the next boss hit is softened after a skip.
  let flagShield = false;
  // Super skill of this run (none before the first win) and its per-boss state.
  let superSkill: SuperKey | null = null;
  let stunned = false;
  let caffeineLeft = 0;
  let storedDamage = 0;
  let cancelNextHit = false;
  let zeroDayUsed = false;
  let multithreadReady = false;
  let overcharged = false;
  const stats = loadStats();
  // What the player had when the current boss started, so a retry starts from there.
  let checkpoint = freshCheckpoint();
  // Questions not asked yet, per boss, so they do not repeat until all were seen.
  const questionDecks = new Map<BossKey, number[]>();

  // Claude Code joins the lineup once the player has won a run without it.
  const extraUnlocked = () => stats.wins >= BATTLE.EXTRA_BOSS_UNLOCK_WINS;
  let lineup: readonly BossDefinition[] = BATTLE.BOSSES;
  const boss = () => lineup[bossIndex];
  const isLastBoss = () => bossIndex === lineup.length - 1;
  // Emergency rollback (secondPhase) fires once per fight.
  let phaseUsed = false;

  // The agent passive is all three passives at once.
  const repeatHalves = () => boss().passive.kind === 'repeatHalf' || boss().passive.kind === 'agent';
  const regenPower = () => {
    const { passive } = boss();
    return passive.kind === 'regen' || passive.kind === 'agent' ? passive.power : 0;
  };
  const escalatePower = () => {
    const { passive } = boss();
    return passive.kind === 'escalate' || passive.kind === 'agent' ? passive.power : 0;
  };
  const phaseAt = () => Math.floor(boss().hp * BATTLE.PHASE_AT);
  const phaseHeal = () => Math.floor(boss().hp * BATTLE.PHASE_HEAL);
  const phaseArmed = () => boss().secondPhase === true && !phaseUsed;

  /** Emergency rollback: the first time the boss drops to PHASE_AT or less (still alive), it recovers PHASE_HEAL. */
  function applyPhase(): string {
    if (!phaseArmed() || bossHp <= 0 || bossHp > phaseAt()) return '';
    phaseUsed = true;
    const power = Math.min(boss().hp - bossHp, phaseHeal());
    bossHp += power;
    window.setTimeout(() => sound.play('bossHeal'), BATTLE.BOSS_DELAY_MS / 3);
    floatText(bossSprite, `+${power}`, 'heal');
    sparkle(bossSprite, BATTLE.SPARKLES, '⏪');
    return fill(t.log.phase, { boss: bossTitle(), power });
  }
  const bossTitle = () => t.bosses[boss().key];

  /** The boss's next move, with Hotfix pressure already added to its power. */
  function currentMove(): BossMove {
    const { pattern } = boss();
    const move = pattern[moveIndex % pattern.length];
    const growth = escalatePower();
    if (growth > 0 && (move.kind === 'hit' || move.kind === 'drain')) {
      return { ...move, power: move.power + Math.floor(moveIndex / pattern.length) * growth };
    }
    return move;
  }

  const has = (perk: PerkKey) => perks.includes(perk);
  const executeThreshold = () => Math.floor(boss().hp * PERK.EXECUTE_SHARE);
  const executeReady = () => has('execute') && bossHp <= executeThreshold();
  const quizSecondsTotal = () => BATTLE.QUIZ_SECONDS + (has('moreTime') ? PERK.EXTRA_SECONDS : 0);
  const refactorCooldown = () => BATTLE.SPECIAL_COOLDOWN + 1 - (has('hotReload') ? PERK.COOLDOWN_CUT : 0);

  /** The next right answer completes the combo. */
  const criticalReady = () => overcharged || streak + 1 >= comboLength;
  const comboGain = (action: Action) =>
    superSkill === 'totalRefactor' && action === 'special' ? SUPER.TOTAL_REFACTOR_COMBO : 1;
  const zeroDayReady = () => superSkill === 'zeroDay' && !zeroDayUsed && playerHp <= SUPER.ZERO_DAY_AT;
  const overchargeReady = () => superSkill === 'atomicDeploy' && !overcharged && healsLeft > 0;
  const freeCoffee = () => has('espresso') || superSkill === 'caffeine';

  /** Damage of a Commit or Refactor: repeated half, then the quiz bonus (or critical), then the shield. */
  const berserk = () => has('berserker') && playerHp <= BATTLE.PLAYER_HP * PERK.BERSERK_AT;

  /**
   * Damage of a Commit or Refactor: base (plus skill bonuses), repeated half,
   * quiz bonus or critical, TDD, then the shield unless a skill pierces it.
   */
  function damageOf(action: 'attack' | 'special', correct: boolean, mods: DamageMods = {}) {
    let damage: number =
      action === 'special' ? BATTLE.SPECIAL : BATTLE.ATTACK + (has('linter') ? PERK.COMMIT_BONUS : 0);
    if (primed) damage += PERK.BLOCK_ATTACK_BONUS;
    if (mods.fast) damage += PERK.FAST_BONUS;
    if (berserk()) damage += PERK.BERSERK_BONUS;
    damage += mods.base ?? 0;
    const repeated = repeatHalves() && lastAction === action && !mods.atomic && !mods.double;
    if (repeated) damage = Math.ceil(damage / 2);
    if (correct) damage = Math.ceil(damage * (mods.critical ?? mult));
    if (mods.caffeine) damage *= SUPER.CAFFEINE_MULTIPLIER;
    if (tddPrimed) damage = Math.ceil(damage * PERK.TDD_MULTIPLIER);
    const shielded = currentMove().kind === 'shield' && !berserk() && !tddPrimed && !mods.atomic && !mods.pierce;
    if (shielded) damage = Math.ceil(damage / 2);
    if (mods.double) damage *= 2;
    damage += mods.flat ?? 0;
    return { damage, repeated, shielded };
  }

  /** HP Technical debt charges to use Refactor now. */
  const debtCost = () => cooldown * PERK.DEBT_HP_PER_TURN;
  const canRefactor = () => cooldown === 0 || has('technicalDebt');

  const canDefend = () => lastAction !== 'defend';

  /** The coach's pick, plus a heads-up when the next right answer is a critical hit. */
  function suggestion(): { action: Action; tip: string } {
    const pick = coachPick();
    if (boss() === BATTLE.EXTRA_BOSS && turnsThisBoss === 0) pick.tip = `${t.tips.extraBoss} ${pick.tip}`;
    if ((pick.action === 'attack' || pick.action === 'special') && criticalReady()) {
      pick.tip += fill(t.tips.comboReady, { streak, combo: comboLength, critical });
    }
    return pick;
  }

  /** The strategy the balance simulation was tuned against. */
  function coachPick(): { action: Action; tip: string } {
    const move = currentMove();
    const { passive } = boss();
    if (executeReady()) return { action: 'attack', tip: fill(t.tips.execute, { threshold: executeThreshold() }) };
    if (isBig(move)) {
      if (canDefend()) return { action: 'defend', tip: fill(t.tips.block, { power: move.power, gain: gainPercent }) };
      return { action: 'attack', tip: t.tips.blockedAlready };
    }
    if (playerHp <= BATTLE.PLAYER_HP * BATTLE.COACH_HEAL_AT && healsLeft > 0)
      return { action: 'heal', tip: t.tips.heal };
    if (move.kind === 'shield') return { action: cooldown === 0 ? 'special' : 'attack', tip: t.tips.shield };
    if (move.kind === 'charge') return { action: 'attack', tip: t.tips.charge };
    let tip = cooldown === 0 ? fill(t.tips.refactor, { multiplier: mult }) : fill(t.tips.commit, { multiplier: mult });
    if (passive.kind === 'agent') tip += fill(t.tips.agentWarning, { power: passive.power });
    if (passive.kind === 'repeatHalf' && lastAction === 'attack' && cooldown > 0) tip += t.tips.repeatWarning;
    if (passive.kind === 'regen') tip += fill(t.tips.regenWarning, { power: passive.power });
    if (passive.kind === 'escalate') tip += t.tips.escalateWarning;
    if (phaseArmed() && bossHp <= phaseAt() * 3) tip += fill(t.tips.phaseWarning, { at: phaseAt(), heal: phaseHeal() });
    return { action: cooldown === 0 ? 'special' : 'attack', tip };
  }

  function describe(move: BossMove): string {
    switch (move.kind) {
      case 'hit':
        return fill(move.power >= BATTLE.BIG_HIT ? t.moves.bigHit : t.moves.hit, { power: move.power });
      case 'drain':
        return fill(t.moves.drain, { power: move.power });
      case 'charge':
        return t.moves.charge;
      case 'shield':
        return t.moves.shield;
    }
  }

  const MOVE_ICONS: Record<BossMove['kind'], string> = { hit: '⚔️', drain: '🩸', charge: '⚡', shield: '🛡️' };

  function setBar(bar: HTMLElement, label: HTMLElement, value: number, max: number) {
    const ratio = Math.max(0, value) / max;
    bar.style.setProperty('--value', String(ratio));
    bar.dataset.low = String(ratio <= 0.3);
    label.textContent = `${t.hp} ${Math.max(0, value)}/${max}`;
  }

  function renderSkills() {
    if (perks.length === 0 && !superSkill) {
      skillsList.textContent = t.noSkills;
      return;
    }
    skillsList.replaceChildren(
      ...perks.map((perk) => {
        const chip = document.createElement('span');
        chip.className = 'skill-chip';
        chip.textContent = `${PERK_EMOJI[perk]} ${t.perks[perk].name}`;
        chip.title = fill(t.perks[perk].text, PERK_VALUES);
        return chip;
      }),
    );
    if (superSkill) {
      const chip = document.createElement('span');
      chip.className = 'skill-chip super';
      chip.textContent = `${SUPER_EMOJI[superSkill]} ${t.supers[superSkill].name}`;
      chip.title = `${t.superLabel}: ${fill(t.supers[superSkill].text, SUPER_VALUES)}`;
      skillsList.prepend(chip);
    }
  }

  function render() {
    renderSkills();
    renderStats();
    const current = boss();
    bossLabel.textContent = fill(t.bossOf, { n: bossIndex + 1, total: lineup.length });
    bossName.textContent = bossTitle();
    bossQuote.textContent = t.quotes[current.key];
    bossSprite.firstChild?.remove();
    bossSprite.prepend(document.createTextNode(current.emoji));
    passiveText.textContent =
      fill(t.passives[current.passive.kind], { power: current.passive.power }) +
      (current.secondPhase ? fill(t.secondPhase, { at: phaseAt(), heal: phaseHeal() }) : '');
    topicText.textContent = t.topics[current.key];
    setBar(bossBar, bossHpText, bossHp, current.hp);
    setBar(playerBar, playerHpText, playerHp, BATTLE.PLAYER_HP);
    const move = currentMove();
    nextMove.textContent = `${MOVE_ICONS[move.kind]} ${describe(move)}`;
    nextMove.dataset.danger = String(move.kind === 'charge' || isBig(move));
    comboDots.replaceChildren(
      ...Array.from({ length: comboLength }, (_, index) => {
        const dot = document.createElement('i');
        dot.dataset.on = String(index < streak);
        return dot;
      }),
    );
    comboText.textContent = fill(t.combo, { streak, combo: comboLength });
    comboBox.dataset.ready = String(phase === 'fight' && criticalReady());

    const hint = phase === 'fight' && !busy ? suggestion() : null;
    if (hint) coach.textContent = hint.tip;

    for (const button of buttons) {
      const action = button.dataset.action;
      const stat = button.querySelector<HTMLElement>('[data-stat]');
      let disabled = busy || phase !== 'fight';
      let statText = '';
      if (action === 'attack' || action === 'special') {
        const { damage, repeated } = damageOf(action, false);
        statText = fill(action === 'attack' ? t.attackStat : t.specialStat, { power: damage });
        if (repeated) statText += ` (${t.repeatedHint})`;
        if (action === 'special' && cooldown > 0) {
          if (has('technicalDebt')) statText = fill(t.specialDebt, { cost: debtCost() });
          else {
            statText = fill(t.specialWait, { turns: cooldown });
            disabled ||= true;
          }
        }
      }
      if (action === 'defend') {
        statText = canDefend() ? fill(t.defendStat, { gain: gainPercent }) : t.defendWait;
        disabled ||= !canDefend();
      }
      if (action === 'heal') {
        statText = fill(t.healStat, { power: BATTLE.HEAL, left: healsLeft });
        disabled ||= healsLeft === 0;
      }
      if (action === 'super') {
        const kind = superSkill === 'zeroDay' || superSkill === 'atomicDeploy' ? superSkill : null;
        button.hidden = kind === null;
        if (kind === 'zeroDay') {
          statText = zeroDayUsed
            ? t.superStat.zeroDayUsed
            : zeroDayReady()
              ? fill(t.superStat.zeroDay, { multiplier: SUPER.ZERO_DAY_MULTIPLIER, seconds: SUPER.ZERO_DAY_SECONDS })
              : fill(t.superStat.zeroDayWait, { at: SUPER.ZERO_DAY_AT });
          disabled ||= !zeroDayReady();
        } else if (kind === 'atomicDeploy') {
          statText = overcharged
            ? t.superStat.atomicArmed
            : healsLeft > 0
              ? t.superStat.atomicDeploy
              : t.superStat.atomicEmpty;
          disabled ||= !overchargeReady();
        }
        const label = button.querySelector<HTMLElement>('.action-label');
        const icon = button.querySelector<HTMLElement>('.action-icon');
        if (kind && label) label.textContent = t.superAction[kind];
        if (kind && icon) icon.textContent = SUPER_EMOJI[kind];
      }
      if (stat) stat.textContent = statText;
      button.disabled = disabled;
      button.dataset.suggested = String(hint?.action === action);
    }
  }

  // ---------- Quiz ----------
  function nextQuestion() {
    const key = boss().key;
    const bank = t.questions[key];
    let deck = questionDecks.get(key);
    if (!deck || deck.length === 0) deck = shuffle(bank.map((_, index) => index));
    const index = deck.pop() ?? 0;
    questionDecks.set(key, deck);
    return bank[index];
  }

  /** Opens the timed question. The first answer in the bank is the right one; options are shuffled. */
  function askQuestion(zeroDay = false): Promise<QuizOutcome> {
    const { q, a: bankAnswers } = nextQuestion();
    const correctAnswer = bankAnswers[0];
    // Rubber duck drops one wrong answer at random.
    const a = has('rubberDuck') ? [correctAnswer, ...shuffle(bankAnswers.slice(1)).slice(1)] : bankAnswers;
    const totalSeconds = zeroDay ? SUPER.ZERO_DAY_SECONDS : quizSecondsTotal();
    const pendingCritical = !zeroDay && criticalReady();
    quizTitle.textContent = zeroDay
      ? fill(t.quiz.zeroDayTitle, { multiplier: SUPER.ZERO_DAY_MULTIPLIER })
      : pendingCritical
        ? `🔥 ${fill(t.quiz.critical, { critical })}`
        : `⚡ ${fill(t.quiz.title, { multiplier: mult })}`;
    quizPrompt.textContent = zeroDay
      ? fill(t.quiz.zeroDayPrompt, { seconds: totalSeconds, pain: SUPER.ZERO_DAY_PAIN })
      : pendingCritical
        ? fill(t.quiz.promptCritical, { streak, combo: comboLength, seconds: totalSeconds, critical })
        : fill(t.quiz.prompt, { seconds: totalSeconds, multiplier: mult });
    dialog.dataset.critical = String(pendingCritical || zeroDay);
    return new Promise((resolve) => {
      let finished = false;
      const opened = Date.now();
      const deadline = opened + totalSeconds * 1000;
      quizQuestion.textContent = q;
      quizFeedback.textContent = '';
      quizFeedback.dataset.tone = '';
      quizTimer.style.setProperty('--left', '1');
      quizSeconds.textContent = fill(t.quiz.seconds, { seconds: totalSeconds });
      quizSkip.disabled = false;

      const optionButtons = shuffle(a).map((answer, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option';
        const key = document.createElement('kbd');
        key.textContent = String(index + 1);
        button.append(key, document.createTextNode(answer));
        button.addEventListener('click', () => {
          if (finished) return;
          if (answer !== correctAnswer && secondChancesLeft > 0) {
            // Second chance: this answer is out, the clock keeps running.
            secondChancesLeft -= 1;
            button.disabled = true;
            button.dataset.state = 'wrong';
            quizFeedback.dataset.tone = 'bad';
            quizFeedback.textContent = fill(t.quiz.secondChance, { left: secondChancesLeft });
            sound.play('wrong');
            return;
          }
          finish(answer === correctAnswer ? 'correct' : 'wrong', button);
        });
        return button;
      });
      quizOptions.replaceChildren(...optionButtons);

      let lastSecond = totalSeconds;
      const timer = window.setInterval(() => {
        const left = Math.max(0, deadline - Date.now());
        const seconds = Math.ceil(left / 1000);
        quizTimer.style.setProperty('--left', String(left / (totalSeconds * 1000)));
        quizSeconds.textContent = fill(t.quiz.seconds, { seconds });
        // Tick through the last seconds, so the clock is heard as well as seen.
        if (seconds < lastSecond && seconds > 0 && seconds <= BATTLE.QUIZ_TICK_FROM) sound.play('tick');
        lastSecond = seconds;
        if (left === 0) finish('timeout');
      }, 100);

      const onKey = (event: KeyboardEvent) => {
        const index = Number(event.key) - 1;
        if (index >= 0 && index < optionButtons.length) {
          event.preventDefault();
          optionButtons[index].click();
        }
      };
      const onCancel = (event: Event) => {
        event.preventDefault();
        finish('skipped');
      };
      const onSkip = () => finish('skipped');

      function finish(result: QuizResult, picked?: HTMLButtonElement) {
        if (finished) return;
        finished = true;
        const answeredAt = Date.now();
        window.clearInterval(timer);
        dialog.removeEventListener('keydown', onKey);
        dialog.removeEventListener('cancel', onCancel);
        quizSkip.removeEventListener('click', onSkip);
        for (const button of optionButtons) {
          button.disabled = true;
          if (button.textContent?.endsWith(correctAnswer)) button.dataset.state = 'right';
        }
        if (picked && result === 'wrong') picked.dataset.state = 'wrong';
        quizSkip.disabled = true;
        if (result === 'correct') sound.play('correct');
        else if (result !== 'skipped') sound.play('wrong');
        quizFeedback.dataset.tone = result === 'correct' ? 'good' : 'bad';
        quizFeedback.textContent =
          result === 'correct'
            ? pendingCritical
              ? fill(t.quiz.critical, { critical })
              : fill(t.quiz.correct, { multiplier: mult })
            : result === 'skipped'
              ? ''
              : fill(result === 'timeout' ? t.quiz.timeout : t.quiz.wrong, { answer: correctAnswer });
        const delay = result === 'skipped' ? 0 : BATTLE.QUIZ_FEEDBACK_MS;
        window.setTimeout(() => {
          dialog.close();
          resolve({
            result,
            fast: result === 'correct' && answeredAt - opened <= PERK.FAST_SECONDS * 1000,
            secondsLeft: Math.max(0, Math.floor((deadline - answeredAt) / 1000)),
          });
        }, delay);
      }

      dialog.addEventListener('keydown', onKey);
      dialog.addEventListener('cancel', onCancel);
      quizSkip.addEventListener('click', onSkip);
      dialog.showModal();
      sound.play('quizOpen');
      optionButtons[0]?.focus();
    });
  }

  // ---------- Flow ----------
  /** Starts the current boss; a retry never starts below the retry minimums. */
  function startBoss(retry = false) {
    bossHp = boss().hp;
    phaseUsed = false;
    turnsThisBoss = 0;
    playerHp = retry ? Math.max(checkpoint.playerHp, BATTLE.RETRY_MIN_HP) : checkpoint.playerHp;
    healsLeft = retry ? Math.max(checkpoint.healsLeft, BATTLE.RETRY_MIN_HEALS) : checkpoint.healsLeft;
    secondChancesLeft = checkpoint.secondChancesLeft;
    backupUsed = checkpoint.backupUsed;
    streakSavesLeft = has('hotStreak') ? PERK.STREAK_SAVES : 0;
    primed = false;
    tddPrimed = false;
    flagShield = false;
    stunned = false;
    caffeineLeft = 0;
    storedDamage = 0;
    cancelNextHit = false;
    zeroDayUsed = false;
    multithreadReady = false;
    overcharged = false;
    moveIndex = 0;
    cooldown = 0;
    defending = false;
    lastAction = null;
    streak = 0;
    busy = false;
    phase = 'fight';
    // A new boss restarts the music from its first bar, or stops it.
    music.stop();
    syncMusic();
    startButton.hidden = true;
    intro.hidden = true;
    arena.hidden = false;
    render();
    buttons.find((button) => button.dataset.suggested === 'true')?.focus();
  }

  function renderStats() {
    const values: Record<string, string> = {
      runs: String(stats.runs),
      wins: String(stats.wins),
      deaths: String(stats.deaths),
      best: stats.bestTurns === null ? t.stats.none : fill(t.stats.bestValue, { turns: stats.bestTurns }),
      winRate: stats.runs === 0 ? t.stats.none : `${Math.round((stats.wins / stats.runs) * 100)}%`,
      claude: extraUnlocked() ? fill(t.stats.claudeValue, { wins: stats.claudeWins }) : t.stats.locked,
    };
    for (const node of statValues) node.textContent = values[node.dataset.statValue ?? ''] ?? t.stats.none;
  }

  function startRun() {
    bossIndex = 0;
    lineup = extraUnlocked() ? [...BATTLE.BOSSES, BATTLE.EXTRA_BOSS] : BATTLE.BOSSES;
    turns = 0;
    log.textContent = '';
    perks = [];
    superSkill = extraUnlocked() ? SUPERS[Math.floor(Math.random() * SUPERS.length)] : null;
    checkpoint = freshCheckpoint();
    restartButton.hidden = true;
    recordStats(stats, (s) => {
      s.runs += 1;
    });
    startBoss();
    sound.play('start');
    coach.textContent = `${t.tips.start} ${coach.textContent ?? ''}`;
    if (superSkill) {
      log.textContent = `${SUPER_EMOJI[superSkill]} ${fill(t.superGranted, { name: t.supers[superSkill].name })} ${fill(t.supers[superSkill].text, SUPER_VALUES)}`;
    }
  }

  function finishBoss() {
    music.stop();
    const last = isLastBoss();
    // Friday Deploy falls in a 4-boss run: Claude Code takes over, no skill offer.
    const toExtra = !last && lineup[bossIndex + 1] === BATTLE.EXTRA_BOSS;
    const downText = fill(last ? t.log.lastBossDown : toExtra ? t.log.extraBossDown : t.log.bossDown, {
      boss: bossTitle(),
      between: BATTLE.BETWEEN_HEAL,
    });
    sparkle(bossSprite, BATTLE.SPARKLES * 2);
    sound.play(last ? 'win' : 'bossDown');
    recordStats(stats, (s) => {
      s.bossesBeaten += 1;
    });
    if (last) {
      phase = 'won';
      const record = stats.bestTurns === null || turns < stats.bestTurns;
      const beatClaude = boss() === BATTLE.EXTRA_BOSS;
      const wasLocked = !extraUnlocked();
      recordStats(stats, (s) => {
        s.wins += 1;
        if (beatClaude) s.claudeWins += 1;
        if (record) s.bestTurns = turns;
      });
      const best = stats.bestTurns ?? turns;
      log.textContent =
        `${downText} ${beatClaude ? `${t.claudeWin} ` : ''}${fill(t.win, { turns, best })}` +
        `${record ? ` ${t.newBest}` : ''}${wasLocked && extraUnlocked() ? ` ${t.unlocked}` : ''}`;
      coach.textContent = log.textContent;
      startButton.textContent = t.again;
      startButton.hidden = false;
      busy = false;
      render();
      startButton.focus();
      return;
    }
    log.textContent = downText;
    checkpoint = {
      playerHp: toExtra ? BATTLE.PLAYER_HP : Math.min(BATTLE.PLAYER_HP, playerHp + BATTLE.BETWEEN_HEAL),
      healsLeft: toExtra ? BATTLE.HEALS_PER_RUN : healsLeft,
      secondChancesLeft,
      backupUsed,
    };
    if (perks.length >= PERK.MAX_PER_RUN) {
      // The run already holds its skills: straight to the next boss.
      window.setTimeout(() => {
        bossIndex += 1;
        startBoss();
        sound.play('start');
      }, BATTLE.BOSS_DELAY_MS * 2);
      return;
    }
    window.setTimeout(() => offerPerks(downText), BATTLE.BOSS_DELAY_MS * 2);
  }

  /** Values the skill texts read, from the same constants the rules use. */
  const PERK_VALUES = {
    chances: PERK.SECOND_CHANCES,
    share: PERK.EXECUTE_SHARE * 100,
    regen: PERK.REGEN,
    armor: PERK.ARMOR,
    seconds: PERK.EXTRA_SECONDS,
    lifesteal: PERK.LIFESTEAL * 100,
    cut: PERK.COOLDOWN_CUT,
    blockBonus: PERK.BLOCK_ATTACK_BONUS,
    saves: PERK.STREAK_SAVES,
    backupHp: PERK.BACKUP_HP,
    debt: PERK.DEBT_HP_PER_TURN,
    fast: PERK.FAST_SECONDS,
    fastBonus: PERK.FAST_BONUS,
    bug: PERK.BUG_DAMAGE,
    berserkHp: Math.floor(BATTLE.PLAYER_HP * PERK.BERSERK_AT),
    berserkBonus: PERK.BERSERK_BONUS,
    flag: PERK.FLAG_REDUCTION,
    tdd: PERK.TDD_MULTIPLIER,
    bonus: PERK.COMMIT_BONUS,
    counter: PERK.COUNTER_SHARE * 100,
  };
  const ALL_PERKS = Object.keys(PERK_EMOJI) as PerkKey[];

  /** Values the super skill texts read. */
  const SUPER_VALUES = {
    flowCut: SUPER.FLOW_CUT,
    cafHits: SUPER.CAFFEINE_HITS,
    cafMult: SUPER.CAFFEINE_MULTIPLIER,
    cafPain: SUPER.CAFFEINE_PAIN,
    ciShare: SUPER.CI_SHARE * 100,
    scaleStep: SUPER.SCALE_STEP,
    scalePain: SUPER.SCALE_PAIN,
    jitSeconds: SUPER.JIT_SECONDS_PER_POINT,
    jitMax: SUPER.JIT_MAX,
    jitHeal: SUPER.JIT_BOSS_HEAL,
    trHeal: SUPER.TOTAL_REFACTOR_HEAL * 100,
    trCombo: SUPER.TOTAL_REFACTOR_COMBO,
    trPain: SUPER.TOTAL_REFACTOR_PAIN,
    zdAt: SUPER.ZERO_DAY_AT,
    zdSeconds: SUPER.ZERO_DAY_SECONDS,
    zdMult: SUPER.ZERO_DAY_MULTIPLIER,
    zdHeal: SUPER.ZERO_DAY_HEAL,
    zdPain: SUPER.ZERO_DAY_PAIN,
    mtCut: SUPER.MULTITHREAD_CUT,
    critical,
  };

  /** After a boss falls: offer random skills the player does not have yet, and keep the one picked. */
  function offerPerks(downText: string) {
    // Caffeine overdose already makes coffee free, so Espresso would be wasted.
    const offered = shuffle(
      ALL_PERKS.filter((perk) => !has(perk) && !(perk === 'espresso' && superSkill === 'caffeine')),
    ).slice(0, PERK.CHOICES);
    perkIntro.textContent = fill(t.perkIntro, {
      boss: bossTitle(),
      n: perks.length + 1,
      max: PERK.MAX_PER_RUN,
    });
    const cards = offered.map((perk) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'perk-card';
      const emoji = document.createElement('span');
      emoji.className = 'perk-emoji';
      emoji.setAttribute('aria-hidden', 'true');
      emoji.textContent = PERK_EMOJI[perk];
      const name = document.createElement('span');
      name.className = 'perk-name';
      name.textContent = t.perks[perk].name;
      const description = document.createElement('span');
      description.className = 'perk-text';
      description.textContent = fill(t.perks[perk].text, PERK_VALUES);
      card.append(emoji, name, description);
      card.addEventListener('click', () => pickPerk(perk, downText));
      return card;
    });
    perkOptions.replaceChildren(...cards);
    perkDialog.showModal();
    sound.play('quizOpen');
    cards[0]?.focus();
  }

  function pickPerk(perk: PerkKey, downText: string) {
    perks.push(perk);
    recordStats(stats, (s) => {
      s.perkPicks[perk] = (s.perkPicks[perk] ?? 0) + 1;
    });
    if (perk === 'secondChance') checkpoint.secondChancesLeft += PERK.SECOND_CHANCES;
    sound.play('start');
    perkDialog.close();
    log.textContent = `${downText} ${PERK_EMOJI[perk]} ${t.perks[perk].name}.`;
    bossIndex += 1;
    startBoss();
  }

  // The skill choice cannot be dismissed: Esc does nothing.
  perkDialog.addEventListener('cancel', (event) => event.preventDefault());

  function bossTurn(playerText: string) {
    const move = currentMove();
    const { hp } = boss();
    const name = bossTitle();
    let bossText = '';
    const wasStunned = stunned;
    if (stunned) {
      stunned = false;
      bossText = fill(t.log.stunSkip, { boss: name });
      floatText(bossSprite, '💫', 'info');
    } else if ((move.kind === 'hit' || move.kind === 'drain') && cancelNextHit) {
      cancelNextHit = false;
      bossText = fill(t.log.hitCancelled, { boss: name });
      sound.play('block');
      floatText(bossSprite, '🔍', 'info');
    } else if (move.kind === 'hit' || move.kind === 'drain') {
      if (defending) {
        bossText = fill(t.log.blocked, { boss: name, damage: move.power });
        sound.play('block');
        floatText(playerSprite, t.float.blocked, 'info');
        sparkle(playerSprite, BATTLE.SPARKLES / 2, '🛡️');
        if (superSkill === 'relentlessCi' && move.power >= BATTLE.BIG_HIT) {
          storedDamage = Math.floor(move.power * SUPER.CI_SHARE);
          bossText += fill(t.log.ciStored, { power: storedDamage });
        }
        if (has('rollback')) {
          const back = Math.floor(move.power * PERK.COUNTER_SHARE);
          bossHp -= back;
          shake(bossSprite);
          floatText(bossSprite, `-${back}`, 'damage');
          bossText += fill(t.log.counter, { power: back, boss: name });
          bossText += applyPhase();
        }
      } else {
        let damage = has('strictTypes') ? Math.max(1, move.power - PERK.ARMOR) : move.power;
        let absorbed = 0;
        if (flagShield) {
          absorbed = Math.min(damage, PERK.FLAG_REDUCTION);
          damage -= absorbed;
          flagShield = false;
        }
        playerHp -= damage;
        sound.play('hurt');
        shake(playerSprite);
        floatText(playerSprite, `-${damage}`, 'damage');
        sparkle(playerSprite, BATTLE.SPARKLES / 2, '💥');
        if (move.kind === 'drain') {
          bossHp = Math.min(hp, bossHp + damage);
          floatText(bossSprite, `+${damage}`, 'heal');
          bossText = fill(t.log.bossDrain, { boss: name, damage });
        } else {
          bossText = fill(t.log.bossHit, { boss: name, damage });
        }
        if (absorbed > 0) bossText += fill(t.log.flagAbsorbs, { power: absorbed });
      }
    } else if (move.kind === 'charge') {
      bossText = fill(t.log.bossCharge, { boss: name });
      sound.play('charge');
    } else {
      bossText = fill(t.log.bossShield, { boss: name });
      sound.play('shieldUp');
    }
    if (bossHp <= 0) {
      // Rollback finished the boss with its own hit.
      defending = false;
      log.textContent = `${playerText} ${bossText}`;
      finishBoss();
      return;
    }
    const regen = wasStunned ? 0 : regenPower();
    if (regen > 0 && bossHp < hp) {
      bossHp = Math.min(hp, bossHp + regen);
      bossText += fill(t.log.regen, { boss: name, power: regen });
    }
    if (playerHp <= 0 && has('backup') && !backupUsed) {
      backupUsed = true;
      playerHp = PERK.BACKUP_HP;
      sound.play('heal');
      bossText += fill(t.log.backup, { power: PERK.BACKUP_HP });
    }
    if (playerHp > 0 && has('selfHealing') && playerHp < BATTLE.PLAYER_HP) {
      playerHp = Math.min(BATTLE.PLAYER_HP, playerHp + PERK.REGEN);
      bossText += fill(t.log.selfHeal, { power: PERK.REGEN });
    }
    defending = false;
    // A cancel only covers the hit right after the charge it was earned on.
    if (move.kind !== 'charge') cancelNextHit = false;
    moveIndex += 1;
    cooldown = Math.max(0, cooldown - 1);
    log.textContent = `${playerText} ${bossText}`;
    if (playerHp <= 0) {
      phase = 'lost';
      music.stop();
      window.setTimeout(() => sound.play('lose'), BATTLE.BOSS_DELAY_MS / 2);
      log.textContent = `${playerText} ${bossText} ${fill(t.log.youDown, { boss: name })}`;
      recordStats(stats, (s) => {
        s.deaths += 1;
      });
      coach.textContent = `${t.lostChoice} ${t.tips.retry}`;
      startButton.textContent = t.retry;
      startButton.hidden = false;
      restartButton.hidden = false;
      busy = false;
      render();
      startButton.focus();
      return;
    }
    busy = false;
    render();
  }

  async function act(action: Action) {
    if (busy || phase !== 'fight') return;
    if (action === 'special' && !canRefactor()) return;
    if (action === 'heal' && healsLeft === 0) return;
    if (action === 'defend' && !canDefend()) return;
    if (action === 'super' && !(zeroDayReady() || overchargeReady())) return;
    busy = true;
    render();
    turns += 1;
    turnsThisBoss += 1;
    // Multithreading needs two Commits back to back.
    if (action !== 'attack') multithreadReady = false;
    let playerText = '';
    if ((action === 'attack' || action === 'special') && executeReady()) {
      // Execute: no question, the boss is finished off.
      const damage = bossHp;
      bossHp = 0;
      if (action === 'special') cooldown = refactorCooldown();
      sound.play('critical');
      shake(bossSprite);
      floatText(bossSprite, `-${damage}`, 'critical');
      sparkle(bossSprite, BATTLE.SPARKLES * 3, '🗡️');
      playerText = fill(t.log.executed, { boss: bossTitle() });
    } else if (action === 'attack' || action === 'special') {
      // Technical debt: an early Refactor is paid in HP, never below 1.
      let debt = 0;
      if (action === 'special' && cooldown > 0) {
        debt = Math.min(debtCost(), playerHp - 1);
        playerHp -= debt;
        if (debt > 0) floatText(playerSprite, `-${debt}`, 'damage');
      }
      const { result, fast, secondsLeft } = await askQuestion();
      const correct = result === 'correct';
      const move = currentMove();
      // Combo: Total refactor counts 2 points; Atomic deploy is always critical.
      const gain = comboGain(action);
      const atomic = correct && overcharged;
      const reaches = streak + gain >= comboLength;
      const isCritical = correct && (atomic || reaches);
      const criticalMultiplier =
        superSkill === 'infiniteScale' && reaches && !atomic
          ? critical + SUPER.SCALE_STEP * (streak + gain - comboLength)
          : critical;
      const flagged = result === 'skipped' && has('featureFlag');
      let comboSaved = false;
      let pain = 0;
      let painText = '';
      if (!correct) {
        // Super skill penalties for a miss, a timeout or a skip.
        if (superSkill === 'infiniteScale' && streak >= comboLength) {
          pain += SUPER.SCALE_PAIN;
          painText += fill(t.log.scaleCrash, { power: SUPER.SCALE_PAIN });
        }
        if (caffeineLeft > 0) {
          caffeineLeft = 0;
          pain += SUPER.CAFFEINE_PAIN;
          painText += fill(t.log.caffeineCrash, { power: SUPER.CAFFEINE_PAIN });
        }
      }
      if (correct) streak = superSkill === 'infiniteScale' || !isCritical ? streak + gain : 0;
      else if (flagged) flagShield = true;
      else if (streak > 0 && streakSavesLeft > 0) {
        streakSavesLeft -= 1;
        comboSaved = true;
      } else streak = 0;
      const hotFast = fast && has('hotDeploy');
      const raging = berserk();
      const tddHit = tddPrimed;
      const jitBonus =
        correct && superSkill === 'jit'
          ? Math.min(SUPER.JIT_MAX, Math.floor(secondsLeft / SUPER.JIT_SECONDS_PER_POINT))
          : 0;
      const released = correct ? storedDamage : 0;
      storedDamage = 0;
      const caffeinated = correct && caffeineLeft > 0;
      if (caffeinated) caffeineLeft -= 1;
      const double = correct && action === 'attack' && superSkill === 'multithread' && multithreadReady;
      multithreadReady = superSkill === 'multithread' && correct && action === 'attack' && !double;
      const pierce = correct && superSkill === 'reverseEngineering' && move.kind === 'shield';
      const { damage, repeated, shielded } = damageOf(action, correct, {
        critical: isCritical ? criticalMultiplier : undefined,
        fast: hotFast,
        base: jitBonus,
        flat: released,
        atomic,
        pierce,
        double,
        caffeine: caffeinated,
      });
      overcharged = false;
      primed = false;
      tddPrimed = false;
      bossHp -= damage;
      // JIT: a wrong answer (not a skip or a timeout) is a bug the boss feeds on.
      let jitHeal = 0;
      if (superSkill === 'jit' && result === 'wrong') {
        jitHeal = Math.min(boss().hp - bossHp, SUPER.JIT_BOSS_HEAL);
        bossHp += jitHeal;
        if (jitHeal > 0) floatText(bossSprite, `+${jitHeal}`, 'heal');
      }
      // Hot deploy: a wrong answer is a bug in production.
      let bug = 0;
      if (has('hotDeploy') && (result === 'wrong' || result === 'timeout')) {
        bug = Math.min(PERK.BUG_DAMAGE, playerHp - 1);
        playerHp -= bug;
        if (bug > 0) floatText(playerSprite, `-${bug}`, 'damage');
      }
      pain = Math.min(pain, playerHp - 1);
      if (pain > 0) {
        playerHp -= pain;
        floatText(playerSprite, `-${pain}`, 'damage');
      }
      let stolen = 0;
      if (has('pairProgramming')) {
        stolen = Math.min(BATTLE.PLAYER_HP - playerHp, Math.floor(damage * PERK.LIFESTEAL));
        playerHp += stolen;
        if (stolen > 0) floatText(playerSprite, `+${stolen}`, 'heal');
      }
      let refactorHeal = 0;
      if (correct && action === 'special' && superSkill === 'totalRefactor') {
        refactorHeal = Math.min(BATTLE.PLAYER_HP - playerHp, Math.floor(damage * SUPER.TOTAL_REFACTOR_HEAL));
        playerHp += refactorHeal;
        if (refactorHeal > 0) floatText(playerSprite, `+${refactorHeal}`, 'heal');
      }
      sound.play(isCritical ? 'critical' : correct ? 'bonus' : 'hit');
      if (action === 'special') {
        cooldown = refactorCooldown();
        if (!correct && superSkill === 'totalRefactor') cooldown += SUPER.TOTAL_REFACTOR_PAIN;
      }
      const flowStun = isCritical && superSkill === 'flow';
      if (flowStun) stunned = true;
      if (flowStun || double) {
        cooldown = Math.max(0, cooldown - (flowStun ? SUPER.FLOW_CUT : SUPER.MULTITHREAD_CUT));
      }
      const chargeBroken = correct && superSkill === 'reverseEngineering' && move.kind === 'charge';
      if (chargeBroken) cancelNextHit = true;
      shake(bossSprite);
      floatText(bossSprite, `-${damage}`, isCritical ? 'critical' : correct ? 'bonus' : 'damage');
      if (isCritical) floatText(bossSprite, fill(t.float.critical, { critical: criticalMultiplier }), 'critical');
      else if (correct) floatText(bossSprite, fill(t.float.bonus, { multiplier: mult }), 'bonus');
      if (isCritical) sparkle(bossSprite, BATTLE.SPARKLES * 3, '🔥');
      else sparkle(bossSprite, action === 'special' || correct ? BATTLE.SPARKLES * 2 : BATTLE.SPARKLES);
      playerText =
        fill(action === 'special' ? t.log.youSpecial : t.log.youAttack, { damage }) +
        (atomic ? t.log.atomic : '') +
        (isCritical
          ? fill(t.log.critical, { critical: criticalMultiplier })
          : correct
            ? fill(t.log.bonus, { multiplier: mult })
            : '') +
        (repeated ? t.log.repeated : '') +
        (shielded ? t.log.shielded : '') +
        (pierce ? t.log.shieldBroken : '') +
        (chargeBroken ? t.log.chargeBroken : '') +
        (double ? t.log.multithread : '') +
        (caffeinated ? fill(t.log.caffeine, { multiplier: SUPER.CAFFEINE_MULTIPLIER }) : '') +
        (jitBonus > 0 ? fill(t.log.jit, { power: jitBonus }) : '') +
        (released > 0 ? fill(t.log.ciRelease, { power: released }) : '') +
        (flowStun ? fill(t.log.stunned, { boss: bossTitle() }) : '') +
        (comboSaved ? t.log.comboSaved : '') +
        (stolen > 0 ? fill(t.log.lifesteal, { power: stolen }) : '') +
        (refactorHeal > 0 ? fill(t.log.totalHeal, { power: refactorHeal }) : '') +
        (!correct && action === 'special' && superSkill === 'totalRefactor'
          ? fill(t.log.totalPain, { power: SUPER.TOTAL_REFACTOR_PAIN })
          : '') +
        (debt > 0 ? fill(t.log.debtPaid, { power: debt }) : '') +
        (hotFast ? fill(t.log.fastBonus, { power: PERK.FAST_BONUS }) : '') +
        (bug > 0 ? fill(t.log.bug, { power: bug }) : '') +
        (jitHeal > 0 ? fill(t.log.jitHeal, { boss: bossTitle(), power: jitHeal }) : '') +
        painText +
        (raging ? t.log.berserk : '') +
        (tddHit ? fill(t.log.tdd, { multiplier: PERK.TDD_MULTIPLIER }) : '') +
        (flagged ? ` ${fill(t.log.flagKept, { power: PERK.FLAG_REDUCTION })}` : '') +
        applyPhase();
    } else if (action === 'super' && superSkill === 'atomicDeploy') {
      // Overcharge is a free action: the coffee is burned, the turn is still yours.
      healsLeft -= 1;
      overcharged = true;
      turns -= 1;
      turnsThisBoss -= 1;
      sound.play('charge');
      sparkle(playerSprite, BATTLE.SPARKLES, '💣');
      log.textContent = t.log.overcharged;
      busy = false;
      render();
      return;
    } else if (action === 'super') {
      // Zero-day patch: a short question, a big hit and a heal, or a painful miss.
      zeroDayUsed = true;
      const { result } = await askQuestion(true);
      if (result === 'correct') {
        let damage: number = BATTLE.ATTACK * SUPER.ZERO_DAY_MULTIPLIER;
        if (currentMove().kind === 'shield') damage = Math.ceil(damage / 2);
        bossHp -= damage;
        const healed = Math.min(BATTLE.PLAYER_HP - playerHp, SUPER.ZERO_DAY_HEAL);
        playerHp += healed;
        sound.play('critical');
        shake(bossSprite);
        floatText(bossSprite, `-${damage}`, 'critical');
        floatText(playerSprite, `+${healed}`, 'heal');
        sparkle(bossSprite, BATTLE.SPARKLES * 3, '☢️');
        playerText = fill(t.log.zeroDayHit, { damage, power: healed }) + applyPhase();
      } else {
        const lost = Math.min(SUPER.ZERO_DAY_PAIN, playerHp - 1);
        playerHp -= lost;
        sound.play('hurt');
        shake(playerSprite);
        if (lost > 0) floatText(playerSprite, `-${lost}`, 'damage');
        playerText = fill(t.log.zeroDayFail, { power: lost });
      }
    } else if (action === 'defend') {
      defending = true;
      const gain = has('cleanTests') ? 0 : Math.min(boss().hp - bossHp, Math.floor(bossHp * BATTLE.BLOCK_BOSS_GAIN));
      bossHp += gain;
      sound.play('shieldUp');
      if (gain > 0) window.setTimeout(() => sound.play('bossHeal'), BATTLE.BOSS_DELAY_MS / 3);
      sparkle(playerSprite, BATTLE.SPARKLES / 2, '🛡️');
      playerText = t.log.youDefend;
      if (gain > 0) {
        floatText(bossSprite, `+${gain}`, 'heal');
        playerText += fill(t.log.bossRecovers, { boss: bossTitle(), power: gain });
      }
      if (has('testSuite')) {
        primed = true;
        playerText += fill(t.log.blockBonus, { power: PERK.BLOCK_ATTACK_BONUS });
      }
      if (has('tdd')) tddPrimed = true;
    } else {
      healsLeft -= 1;
      sound.play('heal');
      playerHp = Math.min(BATTLE.PLAYER_HP, playerHp + BATTLE.HEAL);
      floatText(playerSprite, `+${BATTLE.HEAL}`, 'heal');
      sparkle(playerSprite, BATTLE.SPARKLES / 2, '☕');
      playerText = fill(t.log.youHeal, { power: BATTLE.HEAL });
      if (superSkill === 'caffeine') caffeineLeft = SUPER.CAFFEINE_HITS;
      if (freeCoffee()) {
        // Espresso / Caffeine overdose: coffee is a free action, the turn is still yours.
        turns -= 1;
        turnsThisBoss -= 1;
        log.textContent = fill(t.log.freeCoffee, { power: BATTLE.HEAL });
        busy = false;
        render();
        return;
      }
    }
    lastAction = action === 'super' ? 'attack' : action;
    log.textContent = playerText;
    render();
    if (bossHp <= 0) {
      finishBoss();
      return;
    }
    window.setTimeout(() => bossTurn(playerText), BATTLE.BOSS_DELAY_MS);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      if (isAction(action)) void act(action);
    });
  }

  startButton.addEventListener('click', () => {
    if (phase === 'lost') {
      // Retrying a boss costs every skill picked this run.
      perks = [];
      checkpoint.secondChancesLeft = 0;
      restartButton.hidden = true;
      startBoss(true);
      sound.play('start');
    } else startRun();
  });
  restartButton.addEventListener('click', () => startRun());

  render();
}
