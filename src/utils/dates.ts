import { LANGUAGE_LABELS, LANGUAGE_LOCALES } from '@/constants';
import type { Language } from '@/constants';

/** Year of an ISO date (YYYY-MM-DD) without time-zone drift. */
export function yearOf(date: string): number {
  return Number(date.slice(0, 4));
}

/** "Jan 2024" / "ene 2024", read in UTC so the month never shifts a day back. */
export function monthYear(date: string, lang: Language): string {
  return new Intl.DateTimeFormat(LANGUAGE_LOCALES[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date.slice(0, 10)}T00:00:00Z`));
}

/** "2021 – 2024", "2022" when both years match, "2024 – Present" when ongoing. */
export function yearRange(start: string, end: string | null | undefined, lang: Language): string {
  const from = yearOf(start);
  if (end == null || end === '') return `${from} – ${LANGUAGE_LABELS[lang].present}`;
  const to = yearOf(end);
  return from === to ? `${from}` : `${from} – ${to}`;
}
