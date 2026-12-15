import { PERK_EMOJI, STORAGE_KEYS } from '@/constants';
import type { PerkKey } from '@/constants';

/**
 * Boss Rush stats, kept in one versioned JSON record in localStorage so every
 * counter is read and written together. Anything unreadable starts from zero
 * instead of breaking the game.
 */
export interface BossRushStats {
  version: 1;
  /** Runs started from boss 1. */
  runs: number;
  wins: number;
  /** Every time the player fell, retries included. */
  deaths: number;
  bossesBeaten: number;
  /** Fewest turns to win, or null before the first win. */
  bestTurns: number | null;
  /** Times the player beat Claude Code, the fourth boss unlocked by the first win. */
  claudeWins: number;
  perkPicks: Partial<Record<PerkKey, number>>;
}

const STATS_VERSION = 1;

const emptyStats = (): BossRushStats => ({
  version: STATS_VERSION,
  runs: 0,
  wins: 0,
  deaths: 0,
  bossesBeaten: 0,
  bestTurns: null,
  claudeWins: 0,
  perkPicks: {},
});

const count = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0);

function isPerk(key: string): key is PerkKey {
  return key in PERK_EMOJI;
}

function parse(raw: string | null): BossRushStats | null {
  if (raw === null) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    const record = data as Record<string, unknown>;
    const picks: Partial<Record<PerkKey, number>> = {};
    if (typeof record.perkPicks === 'object' && record.perkPicks !== null) {
      for (const [key, value] of Object.entries(record.perkPicks)) {
        if (isPerk(key)) picks[key] = count(value);
      }
    }
    const best = count(record.bestTurns);
    return {
      version: STATS_VERSION,
      runs: count(record.runs),
      wins: count(record.wins),
      deaths: count(record.deaths),
      bossesBeaten: count(record.bossesBeaten),
      bestTurns: best > 0 ? best : null,
      claudeWins: count(record.claudeWins),
      perkPicks: picks,
    };
  } catch {
    return null;
  }
}

export function loadStats(): BossRushStats {
  try {
    const stored = parse(localStorage.getItem(STORAGE_KEYS.BOSS_RUSH_STATS));
    if (stored) return stored;
    // First load since stats existed: keep the old best-turns record.
    const stats = emptyStats();
    const oldBest = Number(localStorage.getItem(STORAGE_KEYS.BOSS_RUSH_BEST));
    if (oldBest > 0) stats.bestTurns = oldBest;
    return stats;
  } catch {
    return emptyStats();
  }
}

export function saveStats(stats: BossRushStats) {
  try {
    localStorage.setItem(STORAGE_KEYS.BOSS_RUSH_STATS, JSON.stringify(stats));
    localStorage.removeItem(STORAGE_KEYS.BOSS_RUSH_BEST);
  } catch {
    // Private mode or storage disabled: the stats last this visit only.
  }
}

/** Applies one change and saves it right away, so a closed tab never loses a death or a win. */
export function recordStats(stats: BossRushStats, change: (stats: BossRushStats) => void) {
  change(stats);
  saveStats(stats);
}
