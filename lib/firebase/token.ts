import { SignJWT, importPKCS8 } from "jose";
import { getFirebaseConfig } from "./config";

/**
 * OAuth2 access token for the service account.
 *
 * The token lives for an hour and is cached per serverless instance, so a warm
 * function pays for the exchange only once. Scopes are requested together to
 * avoid a second round-trip when one module needs Firestore and another needs
 * Identity Toolkit.
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const EDGE_CACHE_KEY = "https://internal-cache.local/oauth/firebase-access-token";

const SCOPES = [
  "https://www.googleapis.com/auth/datastore",
  "https://www.googleapis.com/auth/identitytoolkit",
  "https://www.googleapis.com/auth/cloud-platform",
].join(" ");

interface CachedToken {
  value: string;
  expiresAt: number;
}

let cached: CachedToken | null = null;
let inflight: Promise<string> | null = null;

function getEdgeCache(): Cache | null {
  try {
    const c = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return c?.default ?? null;
  } catch {
    return null;
  }
}

export async function getAccessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);

  if (cached && cached.expiresAt > now + 60) {
    return cached.value;
  }

  // Collapse concurrent refreshes (a single render can hit several queries).
  if (inflight) return inflight;

  inflight = resolveToken(now).finally(() => {
    inflight = null;
  });

  return inflight;
}

async function resolveToken(now: number): Promise<string> {
  // Check Workers Cache API (survives isolate evictions within a PoP).
  const edgeCache = getEdgeCache();
  if (edgeCache) {
    try {
      const hit = await edgeCache.match(EDGE_CACHE_KEY);
      if (hit) {
        const data = (await hit.json()) as CachedToken;
        if (data?.value && data.expiresAt > now + 60) {
          cached = data;
          return data.value;
        }
      }
    } catch {
      // Ignore cache read errors and fall through to token exchange.
    }
  }

  const token = await requestToken();

  if (edgeCache && cached) {
    const ttl = Math.max(60, cached.expiresAt - Math.floor(Date.now() / 1000) - 120);
    try {
      await edgeCache.put(
        EDGE_CACHE_KEY,
        new Response(JSON.stringify(cached), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": `public, max-age=${ttl}`,
          },
        }),
      );
    } catch {
      // Best-effort edge cache write.
    }
  }

  return token;
}

async function requestToken(): Promise<string> {
  const config = getFirebaseConfig();

  if (!config) {
    throw new Error(
      "[firebase] missing FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY",
    );
  }

  const now = Math.floor(Date.now() / 1000);
  const key = await importPKCS8(config.privateKey, "RS256");

  const assertion = await new SignJWT({ scope: SCOPES })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(config.clientEmail)
    .setAudience(TOKEN_URL)
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`[firebase] token exchange failed (${response.status}): ${detail}`);
  }

  const payload = (await response.json()) as {
    access_token: string;
    expires_in?: number;
  };

  cached = {
    value: payload.access_token,
    expiresAt: now + (payload.expires_in ?? 3600),
  };

  return cached.value;
}

/** Test hook - never used in production paths. */
export function resetAccessTokenCache(): void {
  cached = null;
}
