import { BATTLE, PERK, PERK_EMOJI, STORAGE_KEYS } from '@/constants';
import type { BossKey, BossMove, PerkKey } from '@/constants';
import { fill, prefersReducedMotion, readNumber, required, sparkle, writeNumber } from './shared';
import type { PlaygroundText } from './shared';
import { createSound } from './sound';
import { loadStats, recordStats } from './stats';

type Action = 'attack' | 'defend' | 'heal' | 'special';
type Phase = 'ready' | 'fight' | 'lost' | 'won';
type QuizResult = 'correct' | 'wrong' | 'timeout' | 'skipped';
interface QuizOutcome {
  result: QuizResult;
  /** Answered right within PERK.FAST_SECONDS. */
  fast: boolean;
}

const ACTIONS: readonly Action[] = ['attack', 'defend', 'heal', 'special'];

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
  const stats = loadStats();
  // What the player had when the current boss started, so a retry starts from there.
  const freshCheckpoint = () => ({
    playerHp: BATTLE.PLAYER_HP as number,
    healsLeft: BATTLE.HEALS_PER_RUN as number,
    secondChancesLeft: 0,
    backupUsed: false,
  });
  let checkpoint = freshCheckpoint();
  // Questions not asked yet, per boss, so they do not repeat until all were seen.
  const questionDecks = new Map<BossKey, number[]>();

  const boss = () => BATTLE.BOSSES[bossIndex];
  const bossTitle = () => t.bosses[boss().key];

  /** The boss's next move, with Hotfix pressure already added to its power. */
  function currentMove(): BossMove {
    const { pattern, passive } = boss();
    const move = pattern[moveIndex % pattern.length];
    if (passive.kind === 'escalate' && (move.kind === 'hit' || move.kind === 'drain')) {
      return { ...move, power: move.power + Math.floor(moveIndex / pattern.length) * passive.power };
    }
    return move;
  }

  const has = (perk: PerkKey) => perks.includes(perk);
  const executeThreshold = () => Math.floor(boss().hp * PERK.EXECUTE_SHARE);
  const executeReady = () => has('execute') && bossHp <= executeThreshold();
  const quizSecondsTotal = () => BATTLE.QUIZ_SECONDS + (has('moreTime') ? PERK.EXTRA_SECONDS : 0);
  const refactorCooldown = () => BATTLE.SPECIAL_COOLDOWN + 1 - (has('hotReload') ? PERK.COOLDOWN_CUT : 0);

  /** The next right answer completes the combo. */
  const criticalReady = () => streak + 1 >= comboLength;

  /** Damage of a Commit or Refactor: repeated half, then the quiz bonus (or critical), then the shield. */
  const berserk = () => has('berserker') && playerHp <= BATTLE.PLAYER_HP * PERK.BERSERK_AT;

  /**
   * Damage of a Commit or Refactor: base (plus skill bonuses), repeated half,
   * quiz bonus or critical, TDD, then the shield unless a skill pierces it.
   */
  function damageOf(action: 'attack' | 'special', correct: boolean, isCritical = false, fast = false) {
    let damage: number = action === 'special' ? BATTLE.SPECIAL : BATTLE.ATTACK + (has('linter') ? PERK.COMMIT_BONUS : 0);
    if (primed) damage += PERK.BLOCK_ATTACK_BONUS;
    if (fast) damage += PERK.FAST_BONUS;
    if (berserk()) damage += PERK.BERSERK_BONUS;
    const repeated = boss().passive.kind === 'repeatHalf' && lastAction === action;
    if (repeated) damage = Math.ceil(damage / 2);
    if (correct) damage = Math.ceil(damage * (isCritical ? critical : mult));
    if (tddPrimed) damage = Math.ceil(damage * PERK.TDD_MULTIPLIER);
    const shielded = currentMove().kind === 'shield' && !berserk() && !tddPrimed;
    if (shielded) damage = Math.ceil(damage / 2);
    return { damage, repeated, shielded };
  }

  /** HP Technical debt charges to use Refactor now. */
  const debtCost = () => cooldown * PERK.DEBT_HP_PER_TURN;
  const canRefactor = () => cooldown === 0 || has('technicalDebt');

  const canDefend = () => lastAction !== 'defend';
  const isBig = (move: BossMove) => (move.kind === 'hit' || move.kind === 'drain') && move.power >= BATTLE.BIG_HIT;

  /** The coach's pick, plus a heads-up when the next right answer is a critical hit. */
  function suggestion(): { action: Action; tip: string } {
    const pick = coachPick();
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
    if (playerHp <= BATTLE.PLAYER_HP * BATTLE.COACH_HEAL_AT && healsLeft > 0) return { action: 'heal', tip: t.tips.heal };
    if (move.kind === 'shield') return { action: cooldown === 0 ? 'special' : 'attack', tip: t.tips.shield };
    if (move.kind === 'charge') return { action: 'attack', tip: t.tips.charge };
    let tip = cooldown === 0 ? fill(t.tips.refactor, { multiplier: mult }) : fill(t.tips.commit, { multiplier: mult });
    if (passive.kind === 'repeatHalf' && lastAction === 'attack' && cooldown > 0) tip += t.tips.repeatWarning;
    if (passive.kind === 'regen') tip += fill(t.tips.regenWarning, { power: passive.power });
    if (passive.kind === 'escalate') tip += t.tips.escalateWarning;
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

  function setBar(bar: HTMLElement, label: HTMLElement, value: number, max: number) {
    const ratio = Math.max(0, value) / max;
    bar.style.setProperty('--value', String(ratio));
    bar.dataset.low = String(ratio <= 0.3);
    label.textContent = `${t.hp} ${Math.max(0, value)}/${max}`;
  }

  function renderSkills() {
    if (perks.length === 0) {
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
  }

  function render() {
    renderSkills();
    renderStats();
    const current = boss();
    bossLabel.textContent = fill(t.bossOf, { n: bossIndex + 1, total: BATTLE.BOSSES.length });
    bossName.textContent = bossTitle();
    bossQuote.textContent = t.quotes[current.key];
    bossSprite.firstChild?.remove();
    bossSprite.prepend(document.createTextNode(current.emoji));
    passiveText.textContent = fill(t.passives[current.passive.kind], { power: current.passive.power });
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
  function askQuestion(): Promise<QuizOutcome> {
    const { q, a: bankAnswers } = nextQuestion();
    const correctAnswer = bankAnswers[0];
    // Rubber duck drops one wrong answer at random.
    const a = has('rubberDuck') ? [correctAnswer, ...shuffle(bankAnswers.slice(1)).slice(1)] : bankAnswers;
    const totalSeconds = quizSecondsTotal();
    const pendingCritical = criticalReady();
    quizTitle.textContent = pendingCritical
      ? `🔥 ${fill(t.quiz.critical, { critical })}`
      : `⚡ ${fill(t.quiz.title, { multiplier: mult })}`;
    quizPrompt.textContent = pendingCritical
      ? fill(t.quiz.promptCritical, { streak, combo: comboLength, seconds: totalSeconds, critical })
      : fill(t.quiz.prompt, { seconds: totalSeconds, multiplier: mult });
    dialog.dataset.critical = String(pendingCritical);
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
          resolve({ result, fast: result === 'correct' && answeredAt - opened <= PERK.FAST_SECONDS * 1000 });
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
    playerHp = retry ? Math.max(checkpoint.playerHp, BATTLE.RETRY_MIN_HP) : checkpoint.playerHp;
    healsLeft = retry ? Math.max(checkpoint.healsLeft, BATTLE.RETRY_MIN_HEALS) : checkpoint.healsLeft;
    secondChancesLeft = checkpoint.secondChancesLeft;
    backupUsed = checkpoint.backupUsed;
    streakSavesLeft = has('hotStreak') ? PERK.STREAK_SAVES : 0;
    primed = false;
    tddPrimed = false;
    flagShield = false;
    moveIndex = 0;
    cooldown = 0;
    defending = false;
    lastAction = null;
    streak = 0;
    busy = false;
    phase = 'fight';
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
    };
    for (const node of statValues) node.textContent = values[node.dataset.statValue ?? ''] ?? t.stats.none;
  }

  function startRun() {
    bossIndex = 0;
    turns = 0;
    log.textContent = '';
    perks = [];
    checkpoint = freshCheckpoint();
    restartButton.hidden = true;
    recordStats(stats, (s) => {
      s.runs += 1;
    });
    startBoss();
    sound.play('start');
    coach.textContent = `${t.tips.start} ${coach.textContent ?? ''}`;
  }

  function finishBoss() {
    const last = bossIndex === BATTLE.BOSSES.length - 1;
    const downText = fill(last ? t.log.lastBossDown : t.log.bossDown, {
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
      recordStats(stats, (s) => {
        s.wins += 1;
        if (record) s.bestTurns = turns;
      });
      const best = stats.bestTurns ?? turns;
      log.textContent = `${downText} ${fill(t.win, { turns, best })}${record ? ` ${t.newBest}` : ''}`;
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
      playerHp: Math.min(BATTLE.PLAYER_HP, playerHp + BATTLE.BETWEEN_HEAL),
      healsLeft,
      secondChancesLeft,
      backupUsed,
    };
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

  /** After a boss falls: offer random skills the player does not have yet, and keep the one picked. */
  function offerPerks(downText: string) {
    const offered = shuffle(ALL_PERKS.filter((perk) => !has(perk))).slice(0, PERK.CHOICES);
    perkIntro.textContent = fill(t.perkIntro, {
      boss: bossTitle(),
      n: perks.length + 1,
      max: BATTLE.BOSSES.length - 1,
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
      const text = document.createElement('span');
      text.className = 'perk-text';
      text.textContent = fill(t.perks[perk].text, PERK_VALUES);
      card.append(emoji, name, text);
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
    const { hp, passive } = boss();
    const name = bossTitle();
    let bossText = '';
    if (move.kind === 'hit' || move.kind === 'drain') {
      if (defending) {
        bossText = fill(t.log.blocked, { boss: name, damage: move.power });
        sound.play('block');
        floatText(playerSprite, t.float.blocked, 'info');
        sparkle(playerSprite, BATTLE.SPARKLES / 2, '🛡️');
        if (has('rollback')) {
          const back = Math.floor(move.power * PERK.COUNTER_SHARE);
          bossHp -= back;
          shake(bossSprite);
          floatText(bossSprite, `-${back}`, 'damage');
          bossText += fill(t.log.counter, { power: back, boss: name });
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
    if (passive.kind === 'regen' && bossHp < hp) {
      bossHp = Math.min(hp, bossHp + passive.power);
      bossText += fill(t.log.regen, { boss: name, power: passive.power });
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
    moveIndex += 1;
    cooldown = Math.max(0, cooldown - 1);
    log.textContent = `${playerText} ${bossText}`;
    if (playerHp <= 0) {
      phase = 'lost';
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
    busy = true;
    render();
    turns += 1;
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
      const { result, fast } = await askQuestion();
      const correct = result === 'correct';
      const isCritical = correct && criticalReady();
      const flagged = result === 'skipped' && has('featureFlag');
      let comboSaved = false;
      if (correct) streak = isCritical ? 0 : streak + 1;
      else if (flagged) flagShield = true;
      else if (streak > 0 && streakSavesLeft > 0) {
        streakSavesLeft -= 1;
        comboSaved = true;
      } else streak = 0;
      const hotFast = fast && has('hotDeploy');
      const raging = berserk();
      const tddHit = tddPrimed;
      const { damage, repeated, shielded } = damageOf(action, correct, isCritical, hotFast);
      primed = false;
      tddPrimed = false;
      bossHp -= damage;
      // Hot deploy: a wrong answer is a bug in production.
      let bug = 0;
      if (has('hotDeploy') && (result === 'wrong' || result === 'timeout')) {
        bug = Math.min(PERK.BUG_DAMAGE, playerHp - 1);
        playerHp -= bug;
        if (bug > 0) floatText(playerSprite, `-${bug}`, 'damage');
      }
      let stolen = 0;
      if (has('pairProgramming')) {
        stolen = Math.min(BATTLE.PLAYER_HP - playerHp, Math.floor(damage * PERK.LIFESTEAL));
        playerHp += stolen;
        if (stolen > 0) floatText(playerSprite, `+${stolen}`, 'heal');
      }
      sound.play(isCritical ? 'critical' : correct ? 'bonus' : 'hit');
      if (action === 'special') cooldown = refactorCooldown();
      shake(bossSprite);
      floatText(bossSprite, `-${damage}`, isCritical ? 'critical' : correct ? 'bonus' : 'damage');
      if (isCritical) floatText(bossSprite, fill(t.float.critical, { critical }), 'critical');
      else if (correct) floatText(bossSprite, fill(t.float.bonus, { multiplier: mult }), 'bonus');
      if (isCritical) sparkle(bossSprite, BATTLE.SPARKLES * 3, '🔥');
      else sparkle(bossSprite, action === 'special' || correct ? BATTLE.SPARKLES * 2 : BATTLE.SPARKLES);
      playerText =
        fill(action === 'special' ? t.log.youSpecial : t.log.youAttack, { damage }) +
        (isCritical
          ? fill(t.log.critical, { critical })
          : correct
            ? fill(t.log.bonus, { multiplier: mult })
            : '') +
        (repeated ? t.log.repeated : '') +
        (shielded ? t.log.shielded : '') +
        (comboSaved ? t.log.comboSaved : '') +
        (stolen > 0 ? fill(t.log.lifesteal, { power: stolen }) : '') +
        (debt > 0 ? fill(t.log.debtPaid, { power: debt }) : '') +
        (hotFast ? fill(t.log.fastBonus, { power: PERK.FAST_BONUS }) : '') +
        (bug > 0 ? fill(t.log.bug, { power: bug }) : '') +
        (raging ? t.log.berserk : '') +
        (tddHit ? fill(t.log.tdd, { multiplier: PERK.TDD_MULTIPLIER }) : '') +
        (flagged ? ` ${fill(t.log.flagKept, { power: PERK.FLAG_REDUCTION })}` : '');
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
      if (has('espresso')) {
        // Espresso: coffee is a free action, the turn is still yours.
        turns -= 1;
        log.textContent = fill(t.log.freeCoffee, { power: BATTLE.HEAL });
        busy = false;
        render();
        return;
      }
    }
    lastAction = action;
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
