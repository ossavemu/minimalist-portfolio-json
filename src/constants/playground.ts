export type BossKey = 'mergeConflict' | 'memoryLeak' | 'fridayDeploy' | 'claudeCode';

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
  | { kind: 'escalate'; power: number }
  /** All three at once: repeated moves deal half, it regenerates `power` and its hits grow `power` per cycle. */
  | { kind: 'agent'; power: number };

export interface BossDefinition {
  key: BossKey;
  emoji: string;
  hp: number;
  passive: BossPassive;
  /** Emergency rollback: the first time it drops to PHASE_AT of its HP or less, it recovers PHASE_HEAL of it. */
  secondPhase?: boolean;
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

export type SuperKey =
  | 'flow'
  | 'caffeine'
  | 'relentlessCi'
  | 'infiniteScale'
  | 'jit'
  | 'reverseEngineering'
  | 'totalRefactor'
  | 'zeroDay'
  | 'multithread'
  | 'atomicDeploy';

export const SUPER_EMOJI: Record<SuperKey, string> = {
  flow: '🌊',
  caffeine: '💉',
  relentlessCi: '🛡️',
  infiniteScale: '📈',
  jit: '⚡',
  reverseEngineering: '🔍',
  totalRefactor: '🧬',
  zeroDay: '☢️',
  multithread: '🧵',
  atomicDeploy: '💣',
};

/**
 * Super skills: once the first run is won, every run starts with one at random
 * (the player cannot choose it and keeps it on a retry). Labels read these numbers.
 */
export const SUPER = {
  /** flow: a critical hit stuns the boss (it loses its next move) and cuts Refactor's wait. */
  FLOW_CUT: 2,
  /** caffeine: coffee is free and the next right answers deal ×MULTIPLIER; a miss meanwhile ends it and hurts. */
  CAFFEINE_HITS: 2,
  CAFFEINE_MULTIPLIER: 2,
  CAFFEINE_PAIN: 5,
  /** relentlessCi: blocking a big hit stores this share of it, added after multipliers to the next right answer. */
  CI_SHARE: 0.25,
  /** infiniteScale: the combo never resets on a critical, each one +STEP; a miss with the combo on hurts. */
  SCALE_STEP: 0.25,
  SCALE_PAIN: 10,
  /** jit: +1 base damage per SECONDS_PER_POINT left on the clock (up to MAX); a wrong answer heals the boss. */
  JIT_SECONDS_PER_POINT: 2,
  JIT_MAX: 4,
  JIT_BOSS_HEAL: 8,
  /** totalRefactor: a right Refactor heals a share of its damage and adds COMBO points; a wrong one waits PAIN turns more. */
  TOTAL_REFACTOR_HEAL: 0.5,
  TOTAL_REFACTOR_COMBO: 2,
  TOTAL_REFACTOR_PAIN: 2,
  /** zeroDay: once per boss at AT HP or less, a SECONDS-second question for Commit ×MULTIPLIER and +HEAL HP, or -PAIN HP. */
  ZERO_DAY_AT: 15,
  ZERO_DAY_SECONDS: 5,
  ZERO_DAY_MULTIPLIER: 4,
  ZERO_DAY_HEAL: 15,
  ZERO_DAY_PAIN: 10,
  /** multithread: a second right Commit in a row hits twice (ignoring the repeat penalty) and cuts Refactor's wait. */
  MULTITHREAD_CUT: 2,
} as const;

/** The numbers behind each skill. Labels read them through the same names. */
export const PERK = {
  /** Skills offered after a boss; the player keeps one. */
  CHOICES: 3,
  /** Skills a run can hold: one after boss 1 and one after boss 2, never one after boss 3. */
  MAX_PER_RUN: 2,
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
  /** Emergency rollback threshold and heal, as shares of the boss's max HP (both rounded down). Once per fight. */
  PHASE_AT: 0.1,
  PHASE_HEAL: 0.6,
  /** Wins (3-boss runs) after which every run ends against EXTRA_BOSS. */
  EXTRA_BOSS_UNLOCK_WINS: 1,
  /**
   * Fourth boss, missing from the first run and mandatory once unlocked. The
   * player meets it with full HP and coffees and keeps the run's skills and
   * super skill; a retry also starts full, without skills. Simulated at 75% of
   * answers known: a fight with skills is won 22-60% depending on the super
   * skill (40% on average, 15% with no super); after a retry without skills,
   * 0-40%. A player who knows every answer still needs luck.
   */
  EXTRA_BOSS: {
    key: 'claudeCode',
    emoji: '🤖',
    hp: 70,
    passive: { kind: 'agent', power: 2 },
    secondPhase: true,
    pattern: [
      { kind: 'hit', power: 10 },
      { kind: 'drain', power: 8 },
      { kind: 'shield', power: 0 },
      { kind: 'charge', power: 0 },
      { kind: 'hit', power: 24 },
      { kind: 'hit', power: 12 },
      { kind: 'shield', power: 0 },
    ],
  } satisfies BossDefinition,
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
      secondPhase: true,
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
