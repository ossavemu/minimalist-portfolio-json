export type BossKey = 'mergeConflict' | 'memoryLeak' | 'fridayDeploy';

/** A boss move. `power` is damage (hit, drain) and is ignored by charge and shield. */
export interface BossMove {
  kind: 'hit' | 'drain' | 'charge' | 'shield';
  power: number;
}

/** A boss's passive ability: always on, always shown on screen. */
export type BossPassive =
  /** Your Commit or Refactor deals half damage if you used the same move last turn. */
  | { kind: 'repeatHalf'; power: number }
  /** The boss recovers `power` HP at the end of every turn. */
  | { kind: 'regen'; power: number }
  /** The boss's hits grow by `power` each time its pattern starts over. */
  | { kind: 'escalate'; power: number };

export interface BossDefinition {
  key: BossKey;
  emoji: string;
  hp: number;
  passive: BossPassive;
  /** Repeats forever, so the player can learn it. */
  pattern: readonly BossMove[];
}

/**
 * Boss Rush tuning, balanced with a simulator that plays every move sequence:
 * - the best possible run ends with 17 HP left;
 * - 8 of 72 simple rule-based strategies win, so a player finds one by retrying;
 * - pressing Refactor/Commit without thinking falls to the second boss;
 * - random play wins 0.07% of runs.
 * Re-run that simulation before changing any number here.
 */
export const BATTLE = {
  PLAYER_EMOJI: '🧑‍💻',
  /** Your HP carries over from boss to boss. */
  PLAYER_HP: 48,
  ATTACK: 6,
  SPECIAL: 14,
  /** Turns to wait after a Refactor before the next one. */
  SPECIAL_COOLDOWN: 3,
  HEAL: 10,
  /** Coffees for the whole run, not per boss. */
  HEALS_PER_RUN: 2,
  /** HP recovered after beating a boss. */
  BETWEEN_HEAL: 16,
  /** Hits at or above this power are announced as big hits. */
  BIG_HIT: 12,
  /** Pause between your move and the boss's move, so each one reads. */
  BOSS_DELAY_MS: 650,
  SPARKLES: 10,
  BOSSES: [
    {
      key: 'mergeConflict',
      emoji: '🔀',
      hp: 30,
      passive: { kind: 'repeatHalf', power: 0 },
      pattern: [
        { kind: 'hit', power: 6 },
        { kind: 'hit', power: 6 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 16 },
      ],
    },
    {
      key: 'memoryLeak',
      emoji: '🫗',
      hp: 30,
      passive: { kind: 'regen', power: 2 },
      pattern: [
        { kind: 'drain', power: 6 },
        { kind: 'hit', power: 7 },
        { kind: 'drain', power: 6 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 18 },
      ],
    },
    {
      key: 'fridayDeploy',
      emoji: '🔥',
      hp: 42,
      passive: { kind: 'escalate', power: 3 },
      pattern: [
        { kind: 'hit', power: 7 },
        { kind: 'shield', power: 0 },
        { kind: 'hit', power: 9 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 22 },
        { kind: 'shield', power: 0 },
      ],
    },
  ] satisfies readonly BossDefinition[],
} as const;
