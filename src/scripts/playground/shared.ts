import type { LANGUAGE_LABELS } from '@/constants';

export type PlaygroundText = (typeof LANGUAGE_LABELS)['en']['playground'];

/** Replaces each {key} in a template. */
export function fill(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Finds a required element; throws so a broken template fails loudly in development. */
export function required<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Playground: missing ${selector}`);
  return element;
}

export function readNumber(key: string): number | null {
  try {
    const value = localStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

export function writeNumber(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Private mode or storage disabled: the value lasts this visit only.
  }
}

/** Bursts ✨ sparkles over an element. Skipped when the reader prefers reduced motion. */
export function sparkle(target: HTMLElement, count: number, glyph = '✨') {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.textContent = glyph;
    spark.setAttribute('aria-hidden', 'true');
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const distance = 36 + Math.random() * 34;
    spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    spark.style.setProperty('--rot', `${Math.round(Math.random() * 180 - 90)}deg`);
    target.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }
}
