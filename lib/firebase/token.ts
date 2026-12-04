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

export async function getAccessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);

  if (cached && cached.expiresAt > now + 60) {
    return cached.value;
  }

  // Collapse concurrent refreshes (a single render can hit several queries).
  if (inflight) return inflight;

  inflight = requestToken().finally(() => {
    inflight = null;
  });

  return inflight;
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
