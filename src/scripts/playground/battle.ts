import { BATTLE, STORAGE_KEYS } from '@/constants';
import type { BossMove } from '@/constants';
import { fill, prefersReducedMotion, readNumber, required, sparkle, writeNumber } from './shared';
import type { PlaygroundText } from './shared';

type Action = 'attack' | 'defend' | 'heal' | 'special';
type Phase = 'ready' | 'fight' | 'lost' | 'won';

const ACTIONS: readonly Action[] = ['attack', 'defend', 'heal', 'special'];

function isAction(value: string | undefined): value is Action {
  return (ACTIONS as readonly (string | undefined)[]).includes(value);
}

/**
 * Boss Rush: a turn-based fight against three bosses with fixed, repeating
 * patterns and one passive ability each. The rules here must match the
 * balance simulation described in src/constants/playground.ts.
 */
export function setUpBattle(root: HTMLElement, text: PlaygroundText) {
  const t = text.battle;
  const arena = required<HTMLElement>(root, '[data-arena]');
  const startButton = required<HTMLButtonElement>(root, '[data-battle-start]');
  const bossLabel = required<HTMLElement>(root, '[data-boss-label]');
  const bossName = required<HTMLElement>(root, '[data-boss-name]');
  const bossSprite = required<HTMLElement>(root, '[data-boss-sprite]');
  const bossBar = required<HTMLElement>(root, '[data-boss-bar]');
  const bossHpText = required<HTMLElement>(root, '[data-boss-hp]');
  const passiveText = required<HTMLElement>(root, '[data-passive]');
  const playerSprite = required<HTMLElement>(root, '[data-player-sprite]');
  const playerBar = required<HTMLElement>(root, '[data-player-bar]');
  const playerHpText = required<HTMLElement>(root, '[data-player-hp]');
  const nextMove = required<HTMLElement>(root, '[data-next]');
  const log = required<HTMLElement>(root, '[data-log]');
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-action]'));

  let phase: Phase = 'ready';
  let bossIndex = 0;
  let bossHp = 0;
  let playerHp: number = BATTLE.PLAYER_HP;
  let moveIndex = 0;
  let healsLeft: number = BATTLE.HEALS_PER_RUN;
  let cooldown = 0;
  let defending = false;
  let lastAction: Action | null = null;
  let turns = 0;
  let busy = false;
  // What the player had when the current boss started, so a retry starts from there.
  let checkpoint = { playerHp: BATTLE.PLAYER_HP as number, healsLeft: BATTLE.HEALS_PER_RUN as number };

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

  /** Damage a Commit or Refactor would deal now, after Diverging branches and shields. */
  function damageOf(action: 'attack' | 'special'): { damage: number; repeated: boolean; shielded: boolean } {
    let base: number = action === 'special' ? BATTLE.SPECIAL : BATTLE.ATTACK;
    const repeated = boss().passive.kind === 'repeatHalf' && lastAction === action;
    if (repeated) base = Math.ceil(base / 2);
    const shielded = currentMove().kind === 'shield';
    return { damage: shielded ? Math.ceil(base / 2) : base, repeated, shielded };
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

  function shake(element: HTMLElement) {
    if (prefersReducedMotion()) return;
    element.classList.remove('shake');
    void element.offsetWidth;
    element.classList.add('shake');
  }

  function setBar(bar: HTMLElement, label: HTMLElement, value: number, max: number) {
    const ratio = Math.max(0, value) / max;
    bar.style.setProperty('--value', String(ratio));
    bar.dataset.low = String(ratio <= 0.3);
    label.textContent = `${t.hp} ${Math.max(0, value)}/${max}`;
  }

  function render() {
    const current = boss();
    bossLabel.textContent = fill(t.bossOf, { n: bossIndex + 1, total: BATTLE.BOSSES.length });
    bossName.textContent = bossTitle();
    bossSprite.textContent = current.emoji;
    passiveText.textContent = fill(t.passives[current.passive.kind], { power: current.passive.power });
    setBar(bossBar, bossHpText, bossHp, current.hp);
    setBar(playerBar, playerHpText, playerHp, BATTLE.PLAYER_HP);
    const move = currentMove();
    nextMove.textContent = describe(move);
    nextMove.dataset.danger = String(move.kind === 'charge' || move.power >= BATTLE.BIG_HIT);

    for (const button of buttons) {
      const action = button.dataset.action;
      const hint = button.querySelector<HTMLElement>('[data-hint]');
      let disabled = busy || phase !== 'fight';
      let hintText = '';
      if (action === 'attack' || action === 'special') {
        const { damage, repeated } = damageOf(action);
        hintText = fill(action === 'attack' ? t.attackHint : t.specialHint, { power: damage });
        if (repeated) hintText += ` (${t.repeatedHint})`;
        if (action === 'special') {
          hintText += ` · ${cooldown === 0 ? t.specialReady : fill(t.specialWait, { turns: cooldown })}`;
          disabled ||= cooldown > 0;
        }
      }
      if (action === 'defend') hintText = t.defendHint;
      if (action === 'heal') {
        hintText = fill(t.healHint, { power: BATTLE.HEAL, left: healsLeft });
        disabled ||= healsLeft === 0;
      }
      if (hint) hint.textContent = hintText;
      button.disabled = disabled;
    }
  }

  function startBoss() {
    bossHp = boss().hp;
    playerHp = checkpoint.playerHp;
    healsLeft = checkpoint.healsLeft;
    moveIndex = 0;
    cooldown = 0;
    defending = false;
    lastAction = null;
    busy = false;
    phase = 'fight';
    startButton.hidden = true;
    arena.hidden = false;
    render();
    buttons[0]?.focus();
  }

  function startRun() {
    bossIndex = 0;
    turns = 0;
    log.textContent = '';
    checkpoint = { playerHp: BATTLE.PLAYER_HP, healsLeft: BATTLE.HEALS_PER_RUN };
    startBoss();
  }

  function finishBoss() {
    const last = bossIndex === BATTLE.BOSSES.length - 1;
    const downText = fill(last ? t.log.lastBossDown : t.log.bossDown, {
      boss: bossTitle(),
      between: BATTLE.BETWEEN_HEAL,
    });
    sparkle(bossSprite, BATTLE.SPARKLES * 2);
    if (last) {
      phase = 'won';
      const previous = readNumber(STORAGE_KEYS.BOSS_RUSH_BEST);
      const record = previous === null || turns < previous;
      const best = record ? turns : previous;
      if (record) writeNumber(STORAGE_KEYS.BOSS_RUSH_BEST, turns);
      log.textContent = `${downText} ${fill(t.win, { turns, best })}${record ? ` ${t.newBest}` : ''}`;
      startButton.textContent = t.again;
      startButton.hidden = false;
      busy = false;
      render();
      startButton.focus();
      return;
    }
    log.textContent = downText;
    checkpoint = { playerHp: Math.min(BATTLE.PLAYER_HP, playerHp + BATTLE.BETWEEN_HEAL), healsLeft };
    window.setTimeout(() => {
      bossIndex += 1;
      startBoss();
    }, BATTLE.BOSS_DELAY_MS * 2);
  }

  function bossTurn(playerText: string) {
    const move = currentMove();
    const { hp, passive } = boss();
    const name = bossTitle();
    let bossText = '';
    if (move.kind === 'hit' || move.kind === 'drain') {
      const damage = defending ? Math.ceil(move.power / 2) : move.power;
      playerHp -= damage;
      shake(playerSprite);
      sparkle(playerSprite, BATTLE.SPARKLES / 2, '💥');
      if (move.kind === 'drain') {
        bossHp = Math.min(hp, bossHp + damage);
        bossText = fill(t.log.bossDrain, { boss: name, damage });
      } else {
        bossText = fill(t.log.bossHit, { boss: name, damage });
      }
    } else if (move.kind === 'charge') {
      bossText = fill(t.log.bossCharge, { boss: name });
    } else {
      bossText = fill(t.log.bossShield, { boss: name });
    }
    if (passive.kind === 'regen') {
      bossHp = Math.min(hp, bossHp + passive.power);
      bossText += fill(t.log.regen, { boss: name, power: passive.power });
    }
    defending = false;
    moveIndex += 1;
    cooldown = Math.max(0, cooldown - 1);
    log.textContent = `${playerText} ${bossText}`;
    if (playerHp <= 0) {
      phase = 'lost';
      log.textContent = `${playerText} ${bossText} ${fill(t.log.youDown, { boss: name })}`;
      startButton.textContent = t.retry;
      startButton.hidden = false;
      busy = false;
      render();
      startButton.focus();
      return;
    }
    busy = false;
    render();
  }

  function act(action: Action) {
    if (busy || phase !== 'fight') return;
    if (action === 'special' && cooldown > 0) return;
    if (action === 'heal' && healsLeft === 0) return;
    turns += 1;
    let playerText = '';
    if (action === 'attack' || action === 'special') {
      const { damage, repeated, shielded } = damageOf(action);
      bossHp -= damage;
      if (action === 'special') cooldown = BATTLE.SPECIAL_COOLDOWN + 1;
      shake(bossSprite);
      sparkle(bossSprite, action === 'special' ? BATTLE.SPARKLES * 2 : BATTLE.SPARKLES);
      playerText =
        fill(action === 'special' ? t.log.youSpecial : t.log.youAttack, { damage }) +
        (repeated ? t.log.repeated : '') +
        (shielded ? t.log.shielded : '');
    } else if (action === 'defend') {
      defending = true;
      sparkle(playerSprite, BATTLE.SPARKLES / 2, '🛡️');
      playerText = t.log.youDefend;
    } else {
      healsLeft -= 1;
      playerHp = Math.min(BATTLE.PLAYER_HP, playerHp + BATTLE.HEAL);
      sparkle(playerSprite, BATTLE.SPARKLES / 2, '☕');
      playerText = fill(t.log.youHeal, { power: BATTLE.HEAL });
    }
    lastAction = action;
    busy = true;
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
      if (isAction(action)) act(action);
    });
  }

  startButton.addEventListener('click', () => {
    if (phase === 'lost') startBoss();
    else startRun();
  });

  render();
}
