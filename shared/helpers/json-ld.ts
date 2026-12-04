/**
 * Safely serializes a value for a `<script type="application/ld+json">` block.
 *
 * `JSON.stringify` alone is NOT safe inside a `<script>` element: if any string
 * value contains `</script>` (or a comment opener), the browser terminates the
 * script early and everything after it is parsed as HTML — a classic XSS
 * vector for structured data built from CMS/dictionary content.
 *
 * Escaping `<`, `>` and `&` as JSON unicode escapes keeps the payload valid
 * JSON while making it impossible to close the tag. U+2028/U+2029 are escaped
 * too because they are valid inside JSON strings but were historically invalid
 * in JavaScript string literals.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
