export const LANGUAGES = {
  EN: 'en',
  ES: 'es',
} as const;

export const DEFAULT_LANGUAGE = LANGUAGES.EN;

export const LANGUAGE_NAMES = {
  en: 'English',
  es: 'Español',
} as const;

export const LANGUAGE_FLAGS = {
  en: '🇺🇸',
  es: '🇪🇸',
} as const;

/** BCP 47 locale used for date formatting. */
export const LANGUAGE_LOCALES = {
  en: 'en-US',
  es: 'es-CO',
} as const;

/**
 * Every user-facing UI string, per language. Components must read their
 * strings from here so nothing leaks from one language into the other.
 * Functions build sentences so word order stays natural in each language.
 */
export const LANGUAGE_LABELS = {
  en: {
    pageTitle: (name: string, label: string) => `Portfolio of ${name} – ${label}`,
    switchTo: 'Español',
    switchToAria: 'View this page in Spanish',
    sendEmail: (name: string, email: string) => `Email ${name} at ${email}`,
    callPhone: (name: string, phone: string) => `Call ${name} at ${phone}`,
    messageWhatsApp: (name: string) => `Message ${name} on WhatsApp`,
    visitProfile: (name: string, network: string) => `${name} on ${network}`,
    downloadCV: 'Download CV',
    downloadCVAria: 'Download CV as PDF',
    present: 'Present',
    visitCompany: (company: string) => `Visit ${company}`,
    viewProject: (project: string) => `View project ${project}`,
    viewSource: (project: string) => `View source code of ${project} on GitHub`,
    activeProject: 'Active',
    technologies: 'Technologies',
    photoAlt: (name: string) => `Photo of ${name}`,
    location: 'Location',
    contact: 'Contact',
    toolbar: 'Page controls',
    // Command palette
    openPalette: 'Open command palette',
    paletteShortcut: 'Command palette (⌘K or Ctrl+K)',
    searchPlaceholder: 'Search commands',
    emptyMessage: 'No commands found',
    actionsSection: 'Actions',
    navigateSection: 'Go to',
    socialSection: 'Profiles',
    exportPDF: 'Download CV as PDF',
    switchLanguage: 'Switch to Spanish',
    visit: (network: string) => `Open ${network}`,
    goTo: (section: string) => section,
    footerSelect: 'to select',
    footerNavigate: 'to navigate',
    footerClose: 'to close',
  },
  es: {
    pageTitle: (name: string, label: string) => `Portafolio de ${name} – ${label}`,
    switchTo: 'English',
    switchToAria: 'Ver esta página en inglés',
    sendEmail: (name: string, email: string) => `Enviar un correo a ${name} a ${email}`,
    callPhone: (name: string, phone: string) => `Llamar a ${name} al ${phone}`,
    messageWhatsApp: (name: string) => `Escribir a ${name} por WhatsApp`,
    visitProfile: (name: string, network: string) => `${name} en ${network}`,
    downloadCV: 'Descargar CV',
    downloadCVAria: 'Descargar CV en PDF',
    present: 'Actualidad',
    visitCompany: (company: string) => `Visitar ${company}`,
    viewProject: (project: string) => `Ver el proyecto ${project}`,
    viewSource: (project: string) => `Ver el código fuente de ${project} en GitHub`,
    activeProject: 'Activo',
    technologies: 'Tecnologías',
    photoAlt: (name: string) => `Foto de ${name}`,
    location: 'Ubicación',
    contact: 'Contacto',
    toolbar: 'Controles de la página',
    // Command palette
    openPalette: 'Abrir la paleta de comandos',
    paletteShortcut: 'Paleta de comandos (⌘K o Ctrl+K)',
    searchPlaceholder: 'Buscar comandos',
    emptyMessage: 'No se encontraron comandos',
    actionsSection: 'Acciones',
    navigateSection: 'Ir a',
    socialSection: 'Perfiles',
    exportPDF: 'Descargar CV en PDF',
    switchLanguage: 'Cambiar a inglés',
    visit: (network: string) => `Abrir ${network}`,
    goTo: (section: string) => section,
    footerSelect: 'para elegir',
    footerNavigate: 'para moverte',
    footerClose: 'para cerrar',
  },
} as const;

export type Language = typeof LANGUAGES[keyof typeof LANGUAGES];

/** Returns the language that is not `lang`. */
export function otherLanguage(lang: Language): Language {
  return lang === LANGUAGES.EN ? LANGUAGES.ES : LANGUAGES.EN;
}

/** Narrows Astro.currentLocale (string | undefined) to a supported Language. */
export function toLanguage(locale: string | undefined): Language {
  return locale === LANGUAGES.ES ? LANGUAGES.ES : LANGUAGES.EN;
}
