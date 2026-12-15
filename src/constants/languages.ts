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
    playground: {
      noScript: 'Turn on JavaScript to play.',
      battle: {
        title: 'Boss Rush',
        rules:
          'A hard, turn-based fight against three production bosses. Each boss repeats the same pattern and you always see its next move. Your HP carries over, you get only {heals} coffees for the whole run, and beating a boss restores {between} HP. Every boss also has a passive ability. Learn the patterns: there is very little room for mistakes.',
        start: 'Start the run',
        retry: 'Retry this boss',
        again: 'Play again',
        bossOf: 'Boss {n} of {total}',
        hp: 'HP',
        you: 'You',
        next: 'Next move',
        passive: 'Passive',
        repeatedHint: 'repeated: half',
        actions: 'Your move',
        attack: 'Commit',
        attackHint: 'Deal {power} damage',
        defend: 'Write tests',
        defendHint: 'Halve the next hit',
        heal: 'Coffee',
        healHint: 'Heal {power} ({left} left)',
        special: 'Refactor ✨',
        specialHint: 'Deal {power} damage',
        specialReady: 'Ready',
        specialWait: 'Ready in {turns}',
        moves: {
          hit: 'Hit for {power}',
          bigHit: 'Big hit for {power}!',
          drain: 'Drain {power} HP',
          charge: 'Charging a big hit…',
          shield: 'Shield up: takes half damage',
        },
        log: {
          youAttack: 'You commit: {damage} damage.',
          youSpecial: 'Refactor! {damage} damage.',
          youDefend: 'You write tests and brace.',
          youHeal: 'Coffee: +{power} HP.',
          shielded: ' The shield halves it.',
          repeated: ' Repeated move: half damage.',
          regen: ' {boss} regenerates {power} HP.',
          bossHit: '{boss} hits you for {damage}.',
          bossDrain: '{boss} drains {damage} HP.',
          bossCharge: '{boss} is charging…',
          bossShield: '{boss} raises a shield.',
          bossDown: '{boss} is down! You recover {between} HP.',
          lastBossDown: '{boss} is down!',
          youDown: '{boss} took down production.',
        },
        win: 'You shipped to production! {turns} turns. Best: {best}.',
        newBest: 'New record!',
        bosses: {
          mergeConflict: 'Merge Conflict',
          memoryLeak: 'Memory Leak',
          fridayDeploy: 'Friday Deploy',
        },
        passives: {
          repeatHalf: 'Diverging branches: Commit or Refactor twice in a row deals half damage.',
          regen: 'Steady leak: regenerates {power} HP at the end of every turn.',
          escalate: 'Hotfix pressure: its hits grow +{power} each time its pattern starts over.',
        },
      },
    },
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
    playground: {
      noScript: 'Activa JavaScript para jugar.',
      battle: {
        title: 'Jefes de producción',
        rules:
          'Una pelea por turnos, difícil, contra tres jefes de producción. Cada jefe repite el mismo patrón y siempre ves su siguiente movimiento. Tu vida se arrastra de un jefe al otro, solo tienes {heals} cafés en toda la partida y al vencer a un jefe recuperas {between} de vida. Además, cada jefe tiene una habilidad pasiva. Aprende los patrones: casi no hay margen de error.',
        start: 'Empezar',
        retry: 'Reintentar este jefe',
        again: 'Jugar otra vez',
        bossOf: 'Jefe {n} de {total}',
        hp: 'Vida',
        you: 'Tú',
        next: 'Siguiente movimiento',
        passive: 'Pasiva',
        repeatedHint: 'repetido: mitad',
        actions: 'Tu turno',
        attack: 'Commit',
        attackHint: 'Hace {power} de daño',
        defend: 'Escribir tests',
        defendHint: 'Reduce a la mitad el siguiente golpe',
        heal: 'Café',
        healHint: 'Cura {power} (quedan {left})',
        special: 'Refactor ✨',
        specialHint: 'Hace {power} de daño',
        specialReady: 'Listo',
        specialWait: 'Listo en {turns}',
        moves: {
          hit: 'Golpe de {power}',
          bigHit: '¡Golpe grande de {power}!',
          drain: 'Absorbe {power} de vida',
          charge: 'Cargando un golpe grande…',
          shield: 'Escudo: recibe la mitad del daño',
        },
        log: {
          youAttack: 'Haces commit: {damage} de daño.',
          youSpecial: '¡Refactor! {damage} de daño.',
          youDefend: 'Escribes tests y te cubres.',
          youHeal: 'Café: +{power} de vida.',
          shielded: ' El escudo lo reduce a la mitad.',
          repeated: ' Movimiento repetido: mitad del daño.',
          regen: ' {boss} regenera {power} de vida.',
          bossHit: '{boss} te golpea: {damage} de daño.',
          bossDrain: '{boss} te absorbe {damage} de vida.',
          bossCharge: '{boss} está cargando…',
          bossShield: '{boss} levanta un escudo.',
          bossDown: '¡{boss} cayó! Recuperas {between} de vida.',
          lastBossDown: '¡{boss} cayó!',
          youDown: '{boss} tumbó producción.',
        },
        win: '¡Desplegaste a producción! {turns} turnos. Récord: {best}.',
        newBest: '¡Nuevo récord!',
        bosses: {
          mergeConflict: 'Conflicto de merge',
          memoryLeak: 'Fuga de memoria',
          fridayDeploy: 'Deploy del viernes',
        },
        passives: {
          repeatHalf: 'Ramas divergentes: repetir Commit o Refactor dos turnos seguidos hace la mitad del daño.',
          regen: 'Fuga constante: regenera {power} de vida al final de cada turno.',
          escalate: 'Presión de hotfix: sus golpes suben +{power} cada vez que su patrón vuelve a empezar.',
        },
      },
    },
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
