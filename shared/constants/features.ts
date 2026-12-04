/**
 * Feature switches — the one place to pause part of the product.
 *
 * Keeping the code in place (instead of deleting components) means bringing a
 * feature back is a one-line change with no archaeology.
 */

/**
 * Newsletter signup.
 *
 * PAUSED. With `false`:
 *   - `<Newsletter />` renders nothing, so the block disappears from the home
 *     and word pages;
 *   - `subscribeToNewsletter` refuses new addresses, so the form cannot be
 *     replayed against the server action while it is hidden.
 *
 * Deliberately NOT disabled:
 *   - the unsubscribe pages/action — people must always be able to opt out;
 *   - the dashboard section — it is behind auth and holds the existing list.
 *
 * Set to `true` to bring the signup back.
 */
export const NEWSLETTER_ENABLED = false;
