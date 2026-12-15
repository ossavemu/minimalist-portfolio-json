export const COMPONENT_IDS = {
  LANGUAGE_SWITCHER: 'lang-switcher',
  PALETTE_BUTTON: 'palette-button',
  HOTKEYPAD: 'hotkeypad',
  HOTKEYPAD_FOOTER: 'hotkeypad-footer',
  DOWNLOAD_PDF: 'download-pdf-hero',
  PLAYGROUND: 'playground-root',
} as const;

export const CSS_CLASSES = {
  GLASS: 'glass',
  HIDDEN: 'hidden',
  VISIBLE: 'visible',
  NO_PRINT: 'no-print',
  PRINT: 'print',
} as const;

/** Anchor ids of the page sections. Same in every language so #anchors survive a language switch. */
export const SECTION_IDS = {
  ABOUT: 'about',
  EXPERIENCE: 'experience',
  EDUCATION: 'education',
  PROJECTS: 'projects',
  SKILLS: 'skills',
  PLAYGROUND: 'playground',
} as const;

export const SECTION_TITLES = {
  ABOUT: {
    en: 'About me',
    es: 'Sobre mí',
  },
  EXPERIENCE: {
    en: 'Work experience',
    es: 'Experiencia laboral',
  },
  EDUCATION: {
    en: 'Education',
    es: 'Educación',
  },
  PROJECTS: {
    en: 'Projects',
    es: 'Proyectos',
  },
  SKILLS: {
    en: 'Skills',
    es: 'Habilidades',
  },
  PLAYGROUND: {
    en: 'Playground',
    es: 'Zona de juego',
  },
} as const;

export type SectionKey = keyof typeof SECTION_IDS;

/** How many projects the Projects section shows; the rest open in the "more projects" dialog. */
export const FEATURED_PROJECTS = 2;
