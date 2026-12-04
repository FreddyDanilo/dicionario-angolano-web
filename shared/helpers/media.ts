/**
 * URL helpers for generated media.
 *
 * 142 of the 869 word illustrations have filenames containing spaces or
 * accented characters (`Achas achas.webp`, `Aiué.webp`, `Bandecó.webp`…).
 * Building `.../words/${word}.webp` by hand therefore produced invalid URLs in
 * Open Graph tags, structured data and sitemaps — a broken image references a
 * 404, which is worse than no image at all for Google Images.
 *
 * LOCALES
 * -------
 * `scripts/generate-thumbs.js` renders one card per word PER LOCALE, because
 * each card carries a signature line in its own language ("Dicionário
 * Angolano" / "Angolan Dictionary"):
 *
 *   pt -> /words/<word>.webp
 *   en -> /words/en/<word>.webp
 *
 * Every consumer — the `<img>` on the page, `og:image`, the JSON-LD
 * `ImageObject` and the sitemap `<image:image>` — must ask for the card that
 * matches the page locale, or an English page ends up showing (and submitting
 * to Google Images) a card signed in Portuguese.
 */

export type MediaLocale = "pt" | "en";

export const MEDIA_ORIGIN = (
  process.env.NEXT_PUBLIC_URL_NAKED ||
  process.env.NEXT_PUBLIC_URL ||
  "https://dicionarioangolano.com"
).replace(/\/+$/, "");

/** Public path (no origin) of a word's illustration in a given locale. */
export function wordIllustrationPath(
  word: string,
  lang: MediaLocale = "pt",
): string {
  const file = `${encodeURIComponent(word)}.webp`;
  return lang === "en" ? `/words/en/${file}` : `/words/${file}`;
}

/** Absolute URL of a word's illustration in a given locale. */
export function wordIllustrationUrl(
  word: string,
  lang: MediaLocale = "pt",
  origin: string = MEDIA_ORIGIN,
): string {
  return `${origin.replace(/\/+$/, "")}${wordIllustrationPath(word, lang)}`;
}
