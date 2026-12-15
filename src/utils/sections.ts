import { SECTION_IDS } from '@/constants';

/** Id of the section the reader is looking at, or '' at the top of the page. */
export function currentSectionId(): string {
  const ids = Object.values(SECTION_IDS);
  // At the very bottom the last section may never reach the reading line
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom && window.scrollY > 0) return ids[ids.length - 1];
  let current = '';
  for (const id of ids) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
  }
  return current;
}

/** The same page in another language, keeping the current section as #hash. */
export function withCurrentSection(href: string): string {
  const url = new URL(href, location.href);
  url.hash = currentSectionId();
  return url.href;
}
