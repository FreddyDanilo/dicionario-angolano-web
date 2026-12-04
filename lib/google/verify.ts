import { createRemoteJWKSet, jwtVerify } from "jose";

/**
 * Google Identity verification.
 *
 * The dashboard uses "Continue with Google": the browser gets an ID token from
 * Google Identity Services and the server verifies it against Google's public
 * keys. No Firebase SDK is shipped to the client, and no account is created
 * here - access is granted only to e-mails that already exist in `users`.
 */

const GOOGLE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);

const ISSUERS = ["https://accounts.google.com", "accounts.google.com"];

export interface GoogleIdentity {
  sub: string;
  email: string;
  name: string | null;
  picture: string | null;
}

export function getGoogleClientId(): string | null {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() || null;
}

export async function verifyGoogleIdToken(credential: string): Promise<GoogleIdentity> {
  const clientId = getGoogleClientId();
  const token = (credential || "").trim();

  if (!clientId) throw new Error("GOOGLE_LOGIN_NOT_CONFIGURED");
  if (!token) throw new Error("MISSING_CREDENTIAL");

  const { payload } = await jwtVerify(token, GOOGLE_JWKS, {
    issuer: ISSUERS,
    audience: clientId,
  });

  const email =
    typeof payload.email === "string" ? payload.email.toLowerCase().trim() : "";

  if (!email || payload.email_verified !== true) {
    throw new Error("EMAIL_NOT_VERIFIED");
  }

  return {
    sub: String(payload.sub),
    email,
    name: typeof payload.name === "string" ? payload.name : null,
    picture: typeof payload.picture === "string" ? payload.picture : null,
  };
}
