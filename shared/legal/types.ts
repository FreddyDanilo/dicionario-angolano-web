/**
 * A single block of a legal document.
 *
 * The same shape is used by the mobile app, so the website and the app publish
 * identical text.
 */
export type LegalBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "link"; text: string; url: string }
  | { type: "notice"; text: string };

/** Locales with legal content. */
export type LegalLocale = "pt" | "en";

/** A full legal document. */
export interface LegalDocumentContent {
  /** Document title. */
  title: string;
  /** Blocks rendered in order. */
  blocks: LegalBlock[];
}
