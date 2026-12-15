export const ROUTES = {
  HOME: '/',
} as const;

export const EXTERNAL_LINKS = {
  LINKEDIN_BASE: 'https://linkedin.com/in/',
  GITHUB_BASE: 'https://github.com/',
  MAILTO_PREFIX: 'mailto:',
  TEL_PREFIX: 'tel:',
} as const;

export const META_DEFAULTS = {
  TWITTER_CARD: 'summary',
  OG_TYPE: 'profile',
} as const;

export const ASSETS = {
  CV_PDF: '/pdf/cv.pdf',
} as const;

/** Turns a display phone number ("+57 300 000 0000") into an E.164 tel: href ("tel:+573000000000"). */
export function telHref(phone: string): string {
  return `${EXTERNAL_LINKS.TEL_PREFIX}${phone.replace(/[^\d+]/g, '')}`;
}
