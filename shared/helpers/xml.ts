/**
 * XML helpers for the sitemap / RSS / news-sitemap route handlers.
 *
 * Hand-written XML is easy to get subtly wrong: an unescaped `&` or a `]]>`
 * inside a CDATA section produces a document that parsers reject, and a
 * rejected sitemap means the URLs inside it are simply never crawled.
 */

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

/** Escapes text for use inside an XML text node or attribute value. */
export function escapeXml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => XML_ENTITIES[char]);
}

/**
 * Wraps text in a CDATA section.
 *
 * `]]>` cannot appear inside CDATA, so it is split across two sections
 * (`]]]]><![CDATA[>`) which is the standard, parser-safe workaround.
 */
export function cdata(value: unknown): string {
  const text = String(value ?? "").replace(/]]>/g, "]]]]><![CDATA[>");
  return `<![CDATA[${text}]]>`;
}

/** Trims and collapses whitespace - titles from a CMS are often padded. */
export function cleanText(value: unknown): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Formats a date as an ISO-8601 string, or null when invalid/missing. */
export function isoDate(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** Escapes a URL for use inside `<loc>` (query strings keep `&` escaped). */
export function encodeLoc(url: string): string {
  return escapeXml(url);
}
