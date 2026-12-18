/**
 * Decides whether a URL hash is a real in-page anchor that navigation must
 * preserve.
 *
 * Not every hash is an anchor. AdSense's vignette interstitial appends
 * `#google_vignette` to the URL without adding any element to the page, and
 * treating that fragment as a deep link leaves the previous scroll offset in
 * place. Only a hash that resolves to an element in the current document (or
 * a text fragment, which the browser resolves itself) should keep its
 * position.
 */
const NON_ANCHOR_HASHES = new Set(["#", "#google_vignette"]);

export function hasAnchorTarget(hash: string): boolean {
  if (!hash || NON_ANCHOR_HASHES.has(hash)) return false;

  // Chrome's scroll-to-text fragment: the browser scrolls to matching text,
  // which is not an element with an id.
  if (hash.includes(":~:text=")) return true;

  let id = hash.slice(1);
  if (!id) return false;

  try {
    id = decodeURIComponent(id);
  } catch {
    // Malformed escape sequences keep the raw fragment.
  }

  return document.getElementById(id) !== null;
}
