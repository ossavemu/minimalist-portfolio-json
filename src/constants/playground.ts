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
 * Boss Rush tuning, balanced with a simulator that plays the rules in
 * src/scripts/playground/battle.ts, including quiz answers right or wrong:
 * - answering every question wrong, no sequence of moves can win;
 * - following the coach and answering every question right wins with 17 HP left
 *   in 19 turns (the combo resets when a boss starts);
 * - Memory Leak cannot be beaten without right answers, even from full HP;
 * - retries start with at least RETRY_MIN_HP and RETRY_MIN_HEALS, so a run
 *   cannot get stuck; following the coach, with up to 10 retries per boss, a
 *   player who answers 60% right finishes 94% of runs, 80% or more nearly all.
 * Re-run that simulation before changing any number here.
 */
export const BATTLE = {
  PLAYER_EMOJI: '🧑‍💻',
  COACH_EMOJI: '🦉',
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
  /** A correct quiz answer multiplies Commit or Refactor damage by this. */
  QUIZ_MULTIPLIER: 1.5,
  /** The quiz clock ticks out loud from this many seconds left. */
  QUIZ_TICK_FROM: 3,
  /** Right answers in a row that make a critical hit. Any miss, timeout or skip resets the count. */
  COMBO_LENGTH: 3,
  /** The critical hit's multiplier: the quiz bonus doubled (1.5 × 2). */
  CRITICAL_MULTIPLIER: 3,
  /** Writing tests lets the boss recover this share of its current HP (rounded down). */
  BLOCK_BOSS_GAIN: 0.2,
  /** A retry never starts with less than this HP, so a bad checkpoint cannot lock the run. */
  RETRY_MIN_HP: 24,
  /** A retry never starts with fewer coffees than this. */
  RETRY_MIN_HEALS: 1,
  QUIZ_SECONDS: 10,
  /** How long the quiz shows right or wrong before the attack lands. */
  QUIZ_FEEDBACK_MS: 1100,
  /** The coach suggests a coffee at or below this share of max HP. */
  COACH_HEAL_AT: 0.25,
  /** Pause between your move and the boss's move, so each one reads. */
  BOSS_DELAY_MS: 750,
  SPARKLES: 10,
  BOSSES: [
    {
      key: 'mergeConflict',
      emoji: '🔀',
      hp: 44,
      passive: { kind: 'repeatHalf', power: 0 },
      pattern: [
        { kind: 'hit', power: 7 },
        { kind: 'hit', power: 7 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 18 },
      ],
    },
    {
      key: 'memoryLeak',
      emoji: '🫗',
      hp: 48,
      passive: { kind: 'regen', power: 3 },
      pattern: [
        { kind: 'drain', power: 7 },
        { kind: 'hit', power: 8 },
        { kind: 'drain', power: 7 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 20 },
      ],
    },
    {
      key: 'fridayDeploy',
      emoji: '🔥',
      hp: 64,
      passive: { kind: 'escalate', power: 3 },
      pattern: [
        { kind: 'hit', power: 8 },
        { kind: 'shield', power: 0 },
        { kind: 'hit', power: 10 },
        { kind: 'charge', power: 0 },
        { kind: 'hit', power: 24 },
        { kind: 'shield', power: 0 },
      ],
    },
  ] satisfies readonly BossDefinition[],
} as const;
