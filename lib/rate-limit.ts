import { headers } from "next/headers";

/**
 * Zero-dependency, in-process rate limiter.
 *
 * SECURITY / COST NOTES
 * ---------------------
 * The previous implementation used Firestore: every guarded request performed
 * a network round-trip (100-300 ms) plus a read AND a write against a billed
 * database, and it shipped a service-account private key inside the bundle.
 * This version keeps counters in the warm serverless instance's memory:
 * no network, no extra service, no credentials, no billing.
 *
 * Trade-off: counters are per-instance, so they are a strong speed bump
 * against naive abuse/scripting (which is what these public forms face) but
 * not a globally consistent quota. If a hard global quota is ever needed,
 * swap `hits` for Upstash/Vercel KV behind the same function signature.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

/** Hard cap on tracked keys so a flood of unique keys cannot exhaust memory. */
const MAX_TRACKED_KEYS = 5_000;

const globalForRateLimit = globalThis as unknown as {
  __angolinoRateLimit?: Map<string, Bucket>;
};

const hits: Map<string, Bucket> =
  globalForRateLimit.__angolinoRateLimit ??
  (globalForRateLimit.__angolinoRateLimit = new Map<string, Bucket>());

function evictIfNeeded(now: number) {
  if (hits.size < MAX_TRACKED_KEYS) return;

  for (const [key, bucket] of hits) {
    if (bucket.resetAt <= now) hits.delete(key);
    if (hits.size < MAX_TRACKED_KEYS) return;
  }

  // Still full: drop the oldest entries (Map preserves insertion order).
  const overflow = hits.size - MAX_TRACKED_KEYS + 1;
  let dropped = 0;
  for (const key of hits.keys()) {
    hits.delete(key);
    if (++dropped >= overflow) break;
  }
}

export interface RateLimitOptions {
  /** Max requests allowed inside the window. Default 1. */
  limit?: number;
  /** Window length in milliseconds. Default 60_000 (1 minute). */
  windowMs?: number;
}

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  /** Seconds until the caller may retry. 0 when `ok` is true. */
  retryAfter: number;
}

/**
 * Resolves a per-client bucket key.
 *
 * Returns `null` when the request context is unavailable (unit tests, build-time
 * evaluation, or any runtime without `headers()`). Rate limiting is best-effort
 * and must never break a feature, so the caller fails OPEN in that case rather
 * than throwing.
 */
async function resolveClientKey(action: string): Promise<string | null> {
  try {
    const headersList = await headers();

    // On Cloudflare Workers `cf-connecting-ip` is set by the platform edge and
    // cannot be spoofed by clients. Fall back to `x-forwarded-for` / `x-real-ip`
    // for local development and other proxies.
    const cfIp = headersList.get("cf-connecting-ip")?.trim();
    const forwarded = headersList.get("x-forwarded-for");
    const ip =
      cfIp ||
      (forwarded ? forwarded.split(",")[0]?.trim() : undefined) ||
      headersList.get("x-real-ip")?.trim() ||
      "unknown";

    return `${action}:${ip}`;
  } catch {
    return null;
  }
}

/** Non-throwing check. Prefer this in new code. */
export async function rateLimit(
  action: string,
  { limit = 1, windowMs = 60_000 }: RateLimitOptions = {},
): Promise<RateLimitResult> {
  const key = await resolveClientKey(action);

  // No request context -> cannot attribute the call to a client. Allow it.
  if (key === null) {
    return { ok: true, remaining: limit, retryAfter: 0 };
  }

  const now = Date.now();

  evictIfNeeded(now);

  const bucket = hits.get(key);

  if (!bucket || bucket.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }

  if (bucket.count >= limit) {
    return {
      ok: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count, retryAfter: 0 };
}

/**
 * Backwards-compatible guard used by the public forms.
 * Throws when the caller is over the limit.
 */
export async function checkRateLimit(
  action: string,
  options: RateLimitOptions = {},
): Promise<void> {
  const { ok, retryAfter } = await rateLimit(action, options);

  if (!ok) {
    throw new Error(
      `Demasiados pedidos. Tente novamente em ${retryAfter}s.`,
    );
  }
}
