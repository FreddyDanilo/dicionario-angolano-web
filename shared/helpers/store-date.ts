/**
 * Formats a plain day (`YYYY-MM-DD`) for display, in the reader's locale.
 *
 * WHY NOT `dateFormatter`
 * -----------------------
 * That helper is Portuguese-only (`8 de Set de 2026`) and formats in the
 * reader's LOCAL timezone. Store data gives us days, not instants: parsing
 * "2026-09-08" yields UTC midnight, so formatting it without `timeZone: "UTC"`
 * renders the 7th for every reader west of Greenwich - a review that appears
 * to predate the update it belongs to.
 *
 * `month: "long"` on purpose: `month: "short"` in pt-PT degrades to the
 * numeric "8/09/2026".
 */
export function formatStoreDate(day: string, locale: string): string {
  const date = new Date(`${day}T00:00:00Z`);

  // Unparseable input: show it as stored rather than "Invalid Date".
  if (Number.isNaN(date.getTime())) return day;

  return new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
