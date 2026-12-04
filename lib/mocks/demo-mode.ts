import { isFirebaseConfigured } from "@/lib/firebase/config";

/**
 * Local / Demo Mode helpers.
 *
 * SECURITY MODEL
 * --------------
 * - When real Firebase credentials are configured (production), mock data and
 *   demo login are ALWAYS disabled.
 * - When Firebase is NOT configured (e.g. a fresh `git clone` running locally
 *   or CI running `next build`), `shouldUseMockStore()` returns `true` so the
 *   entire site (blog, categories, dashboard, suggestions, newsletter, etc.)
 *   works out of the box with rich local mock data.
 * - `isDemoAuthEnabled()` is strictly gated: it is never active when Firebase
 *   or Google OAuth is configured, and in production builds it requires an
 *   explicit `DEMO_MODE=true` or `NEXT_PUBLIC_DEMO_MODE=true` opt-in.
 */

const isExplicitDemoFlag = () =>
  process.env.DEMO_MODE === "true" || process.env.NEXT_PUBLIC_DEMO_MODE === "true";

/** True when Firestore/Auth calls should be served by the local mock store. */
export function shouldUseMockStore(): boolean {
  if (isFirebaseConfigured()) return false;
  if (process.env.NODE_ENV === "test" && !isExplicitDemoFlag()) return false;
  return true;
}

/** True when one-click local demo login is permitted on /login. */
export function isDemoAuthEnabled(): boolean {
  if (isFirebaseConfigured()) return false;
  if (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim()) return false;
  if (isExplicitDemoFlag()) return true;
  return process.env.NODE_ENV === "development";
}

/** Client-safe check for rendering the demo login panel on /login. */
export function isClientDemoAuthEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim()) return false;
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return true;
  return process.env.NODE_ENV === "development";
}
