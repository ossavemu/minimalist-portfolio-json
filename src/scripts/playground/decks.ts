import { STORAGE_KEYS } from '@/constants';
import type { BossKey } from '@/constants';

/**
 * The questions each boss has not asked yet, kept in localStorage so a new
 * visit continues the shuffled deck instead of starting over: no question
 * repeats until the player has seen the whole bank. Bank indexes are the same
 * in every language, so switching language keeps the deck.
 */
type Decks = Partial<Record<BossKey, number[]>>;

function read(): Decks {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOSS_RUSH_DECKS) ?? '{}');
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {};
    const decks: Decks = {};
    for (const [key, value] of Object.entries(data)) {
      if (Array.isArray(value) && value.every((index) => Number.isInteger(index) && index >= 0)) {
        decks[key as BossKey] = value;
      }
    }
    return decks;
  } catch {
    return {};
  }
}

export function createDecks(shuffle: (items: readonly number[]) => number[]) {
  const decks = read();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEYS.BOSS_RUSH_DECKS, JSON.stringify(decks));
    } catch {
      // Storage disabled: the deck lasts this visit only.
    }
  }

  return {
    /** The next unseen question index for a boss whose bank holds `size` questions. */
    draw(key: BossKey, size: number): number {
      let deck = (decks[key] ?? []).filter((index, at, all) => index < size && all.indexOf(index) === at);
      if (deck.length === 0) deck = shuffle(Array.from({ length: size }, (_, index) => index));
      const index = deck.pop() ?? 0;
      decks[key] = deck;
      save();
      return index;
    },
  };
}
