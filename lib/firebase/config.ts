/**
 * Firebase configuration (server-side only).
 *
 * The project deliberately avoids `firebase-admin`: it pulled gRPC and dozens
 * of transitive packages into every serverless bundle (see the note in
 * `lib/ga4.ts`). Everything here talks to the same Google APIs over REST with
 * a JWT signed by `jose` - already a dependency.
 *
 * Credentials are read from `FIREBASE_*`. The existing GA4 service account
 * (`GA_CLIENT_EMAIL` / `GA_PRIVATE_KEY`) is accepted as a fallback because it
 * is the same `firebase-adminsdk-*` identity, so a fresh clone only needs one
 * set of credentials.
 */

export interface FirebaseConfig {
  projectId: string;
  clientEmail: string;
  privateKey: string;
  apiKey: string;
  authDomain: string;
}

function firstDefined(...values: (string | undefined)[]): string | undefined {
  for (const value of values) {
    if (value && value.trim()) return value.trim();
  }
  return undefined;
}

function normalizeKey(raw: string): string {
  return raw.includes("\\n") ? raw.replace(/\\n/g, "\n") : raw;
}

let cached: FirebaseConfig | null | undefined;

/**
 * Returns the configuration, or `null` when the project is not configured.
 * Callers use that to fall back to the mock data layer instead of crashing.
 */
export function getFirebaseConfig(): FirebaseConfig | null {
  if (cached !== undefined) return cached;

  const projectId = firstDefined(process.env.FIREBASE_PROJECT_ID);
  const clientEmail = firstDefined(
    process.env.FIREBASE_CLIENT_EMAIL,
    process.env.GA_CLIENT_EMAIL,
  );
  const privateKey = firstDefined(
    process.env.FIREBASE_PRIVATE_KEY,
    process.env.GA_PRIVATE_KEY,
  );
  const apiKey = firstDefined(
    process.env.FIREBASE_API_KEY,
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  );

  if (!projectId || !clientEmail || !privateKey || !apiKey) {
    cached = null;
    return cached;
  }

  cached = {
    projectId,
    clientEmail,
    privateKey: normalizeKey(privateKey),
    apiKey,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || `${projectId}.firebaseapp.com`,
  };

  return cached;
}

export function isFirebaseConfigured(): boolean {
  return getFirebaseConfig() !== null;
}

export function resetFirebaseConfigCache(): void {
  cached = undefined;
}
