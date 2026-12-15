export const STORAGE_KEYS = {
  LANGUAGE: 'language',
  BOSS_RUSH_BEST: 'bossRushBest',
  BOSS_RUSH_SOUND: 'bossRushSound',
  /** One versioned JSON record with every Boss Rush stat. Replaces BOSS_RUSH_BEST. */
  BOSS_RUSH_STATS: 'bossRushStats',
  /** Unasked question indexes per boss, so a new visit does not repeat questions. */
  BOSS_RUSH_DECKS: 'bossRushDecks',
} as const;

export const STORAGE_VALUES = {
  FIRST_VISIT_CHECK: 'hasVisited',
} as const;
