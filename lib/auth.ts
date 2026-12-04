import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export type Role = "SUPER_ADMIN" | "ADMIN" | "EDITOR" | "AUTHOR";

export const ROLES: readonly Role[] = [
  "SUPER_ADMIN",
  "ADMIN",
  "EDITOR",
  "AUTHOR",
] as const;

export interface AuthPayload extends JWTPayload {
  sub: string;
  email: string;
  role: Role;
  userId: string;
}

export const ROLE_HIERARCHY: Record<Role, number> = {
  SUPER_ADMIN: 4,
  ADMIN: 3,
  EDITOR: 2,
  AUTHOR: 1,
};

const JWT_ISSUER = "angolino-web";
const JWT_AUDIENCE = "angolino-admin";
const MIN_SECRET_BYTES = 32;

const LOCAL_DEV_FALLBACK_SECRET =
  "local-development-only-demo-secret-do-not-use-in-production-32ch";

function isLocalDemoJwtAllowed(): boolean {
  if (process.env.DEMO_MODE === "true" || process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
    return true;
  }
  return process.env.NODE_ENV === "development";
}

/**
 * Resolve the signing key.
 *
 * SECURITY: in production there is deliberately NO fallback secret. A hard-coded
 * fallback would let anyone who reads the source forge a SUPER_ADMIN session
 * whenever the env var is missing. We fail closed in production and tests, and
 * only allow a local-only secret when running in local development / demo mode.
 */
function getSecretKey(): Uint8Array {
  const rawSecret = process.env.JWT_SECRET;

  if (!rawSecret || rawSecret.length < MIN_SECRET_BYTES) {
    if (!rawSecret && isLocalDemoJwtAllowed()) {
      return new TextEncoder().encode(LOCAL_DEV_FALLBACK_SECRET);
    }

    throw new Error(
      `[auth] JWT_SECRET is missing or too short (min ${MIN_SECRET_BYTES} chars). ` +
        "Refusing to sign or verify tokens with a weak/absent secret.",
    );
  }

  return new TextEncoder().encode(rawSecret);
}

/** Build-time/edge-safe check so callers can fail gracefully in the UI. */
export function isAuthConfigured(): boolean {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.length >= MIN_SECRET_BYTES) {
    return true;
  }
  return !process.env.JWT_SECRET && isLocalDemoJwtAllowed();
}

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export interface SignTokenInput {
  sub: string;
  email: string;
  role: Role;
}

export async function signToken(
  payload: SignTokenInput,
  expiresIn: string = "8h",
): Promise<string> {
  if (!isRole(payload.role)) {
    throw new Error("[auth] refusing to sign a token with an unknown role");
  }
  if (!payload.sub) {
    throw new Error("[auth] refusing to sign a token without a subject");
  }

  return await new SignJWT({
    email: payload.email,
    role: payload.role,
    userId: payload.sub,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(payload.sub)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setNotBefore("0s")
    .setExpirationTime(expiresIn)
    .sign(getSecretKey());
}

export async function verifyToken(token: string): Promise<AuthPayload | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      // Pin the algorithm: blocks "alg: none" and RS/HS confusion attacks.
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    const userId = (payload.userId ?? payload.sub) as string | undefined;

    if (!payload.sub || !userId || !isRole(payload.role)) {
      return null;
    }

    return {
      ...payload,
      sub: payload.sub,
      userId,
      email: typeof payload.email === "string" ? payload.email : "",
      role: payload.role,
    } as AuthPayload;
  } catch {
    // Never surface the reason (expired vs. bad signature vs. bad issuer).
    return null;
  }
}

export function hasMinimumRole(userRole: Role, minimumRole: Role): boolean {
  const userLevel = ROLE_HIERARCHY[userRole];
  const requiredLevel = ROLE_HIERARCHY[minimumRole];
  if (userLevel === undefined || requiredLevel === undefined) return false;
  return userLevel >= requiredLevel;
}
