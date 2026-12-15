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
/**
 * Skills (perks): after each of the first two bosses the player picks one of
 * PERK_CHOICES random skills, so a run holds at most two and no two runs play
 * the same. Each skill lasts until the run ends.
 *
 * Tuned with a simulator that plays the coach with random skill picks: a player
 * who knows half the answers (and guesses the rest) wins a first try 47% of the
 * time with skills (24% without). With one skill forced after boss 1, first-try
 * wins range from 33% (rubberDuck) to 68% (tdd, hotReload); berserker lands at
 * 58%. moreTime, technicalDebt and featureFlag depend on choices or speed the
 * coach does not make, so the simulator cannot score them.
 */
export type PerkKey =
  | 'secondChance'
  | 'execute'
  | 'selfHealing'
  | 'strictTypes'
  | 'espresso'
  | 'moreTime'
  | 'hotStreak'
  | 'pairProgramming'
  | 'hotReload'
  | 'linter'
  | 'rubberDuck'
  | 'cleanTests'
  | 'testSuite'
  | 'rollback'
  | 'backup'
  | 'technicalDebt'
  | 'hotDeploy'
  | 'berserker'
  | 'featureFlag'
  | 'tdd';

export const PERK_EMOJI: Record<PerkKey, string> = {
  secondChance: '🔁',
  execute: '🗡️',
  selfHealing: '💚',
  strictTypes: '🛡️',
  espresso: '☕',
  moreTime: '⏳',
  hotStreak: '🔥',
  pairProgramming: '🤝',
  hotReload: '⚡',
  linter: '🧹',
  rubberDuck: '🦆',
  cleanTests: '🧪',
  testSuite: '🧱',
  rollback: '↩️',
  backup: '💾',
  technicalDebt: '💣',
  hotDeploy: '🚀',
  berserker: '😤',
  featureFlag: '🚩',
  tdd: '🔬',
};

/** The numbers behind each skill. Labels read them through the same names. */
export const PERK = {
  /** Skills offered after a boss; the player keeps one. */
  CHOICES: 3,
  /** secondChance: wrong answers you may retry, per run. */
  SECOND_CHANCES: 3,
  /** execute: a boss at or below this share of its max HP (rounded down) dies to your next hit. */
  EXECUTE_SHARE: 0.25,
  /** selfHealing: HP recovered at the end of every turn. */
  REGEN: 1,
  /** strictTypes: damage removed from every boss hit (never below 1). */
  ARMOR: 1,
  /** moreTime: extra seconds per question. */
  EXTRA_SECONDS: 5,
  /** hotStreak: misses per boss that do not break the combo. */
  STREAK_SAVES: 2,
  /** pairProgramming: share of the damage you deal that heals you (rounded down). */
  LIFESTEAL: 0.15,
  /** hotReload: turns removed from Refactor's cooldown. */
  COOLDOWN_CUT: 2,
  /** testSuite: extra damage on your next Commit or Refactor after you block. */
  BLOCK_ATTACK_BONUS: 4,
  /** linter: extra Commit damage. */
  COMMIT_BONUS: 2,
  /** rollback: share of a blocked hit sent back to the boss (rounded down). */
  COUNTER_SHARE: 0.25,
  /** backup: HP you keep when a hit would take you down (once per run). */
  BACKUP_HP: 12,
  /** technicalDebt: HP paid per turn of Refactor's wait when you use it early (never below 1 HP). */
  DEBT_HP_PER_TURN: 5,
  /** hotDeploy: a right answer within this many seconds adds FAST_BONUS base damage. */
  FAST_SECONDS: 3,
  FAST_BONUS: 4,
  /** hotDeploy: a wrong answer costs this HP (never below 1 HP). */
  BUG_DAMAGE: 3,
  /** berserker: active at or below this share of max HP; adds damage and ignores the shield. */
  BERSERK_AT: 0.35,
  BERSERK_BONUS: 3,
  /** featureFlag: a skip keeps the combo and the next boss hit loses this much damage. */
  FLAG_REDUCTION: 5,
  /** tdd: after a block, the next Commit or Refactor is multiplied again and ignores the shield. */
  TDD_MULTIPLIER: 1.5,
} as const;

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
