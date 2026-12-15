export type SocialIcon = Record<string, string | ((props: Record<string, unknown>) => unknown)>;

/** A command palette entry, serialized from the server into a data attribute. */
export interface PaletteCommand {
  id: string;
  kind: 'download' | 'language' | 'section' | 'link';
  title: string;
  section: string;
  /** Hotkey letter; the modifier (⌘ or Ctrl) is added in the browser. */
  letter: string;
  /** URL, file path or section id, depending on kind. */
  target: string;
  filename?: string;
  network?: string;
}
