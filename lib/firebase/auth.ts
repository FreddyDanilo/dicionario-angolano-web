import { getFirebaseConfig } from "./config";
import { getAccessToken } from "./token";
import { shouldUseMockStore } from "@/lib/mocks/demo-mode";
import { mockGetDocument } from "@/lib/mocks/firestore-store";

/**
 * Firebase Authentication over REST.
 *
 * The dashboard signs in with e-mail/password, but the browser never loads the
 * Firebase SDK: the Server Action performs the exchange, receives the ID
 * token, and issues the project's own short-lived session cookie. That keeps
 * the dashboard bundle unchanged and avoids shipping a second auth library to
 * visitors who never log in.
 */

const IDENTITY_TOOLKIT = "https://identitytoolkit.googleapis.com/v1";

export interface AuthenticatedUser {
  uid: string;
  email: string;
  idToken: string;
}

export class FirebaseAuthError extends Error {
  constructor(
    message: string,
    readonly code: string,
  ) {
    super(message);
    this.name = "FirebaseAuthError";
  }
}

function requireConfig() {
  const config = getFirebaseConfig();
  if (!config) throw new FirebaseAuthError("Firebase is not configured", "NOT_CONFIGURED");
  return config;
}

/** Exchange e-mail + password for a Firebase ID token (client API). */
export async function signInWithPassword(
  email: string,
  password: string,
): Promise<AuthenticatedUser> {
  const config = requireConfig();

  const response = await fetch(
    `${IDENTITY_TOOLKIT}/accounts:signInWithPassword?key=${config.apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
      cache: "no-store",
    },
  );

  const payload = (await response.json()) as {
    localId?: string;
    email?: string;
    idToken?: string;
    error?: { message?: string };
  };

  if (!response.ok || !payload.localId || !payload.idToken) {
    const code = payload.error?.message ?? "UNKNOWN";
    throw new FirebaseAuthError(mapError(code), code);
  }

  return { uid: payload.localId, email: payload.email ?? email, idToken: payload.idToken };
}

function mapError(code: string): string {
  if (code.startsWith("EMAIL_NOT_FOUND") || code.startsWith("INVALID_PASSWORD")) {
    return "Credenciais inválidas.";
  }
  if (code.startsWith("TOO_MANY_ATTEMPTS_TRY_LATER")) {
    return "Demasiadas tentativas. Tente novamente mais tarde.";
  }
  if (code.startsWith("USER_DISABLED")) {
    return "Esta conta está desativada.";
  }
  return "Não foi possível iniciar sessão.";
}

async function adminRequest<T>(path: string, body: unknown): Promise<T> {
  const config = requireConfig();
  const token = await getAccessToken();

  const response = await fetch(`${IDENTITY_TOOLKIT}/projects/${config.projectId}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const payload = (await response.json()) as T & { error?: { message?: string } };

  if (!response.ok) {
    throw new FirebaseAuthError(
      payload.error?.message ?? "Auth admin request failed",
      payload.error?.message ?? "UNKNOWN",
    );
  }

  return payload;
}

export async function createAuthUser(input: {
  email: string;
  password: string;
  displayName?: string;
}): Promise<string> {
  if (shouldUseMockStore()) {
    return `demo-user-${globalThis.crypto.randomUUID().slice(0, 8)}`;
  }

  const created = await adminRequest<{ localId: string }>("/accounts", {
    email: input.email,
    password: input.password,
    displayName: input.displayName,
    emailVerified: false,
  });

  return created.localId;
}

export async function updateAuthUser(
  uid: string,
  data: { email?: string; password?: string; displayName?: string; disabled?: boolean },
): Promise<void> {
  if (shouldUseMockStore()) return;

  await adminRequest("/accounts:update", {
    localId: uid,
    ...(data.email ? { email: data.email } : {}),
    ...(data.password ? { password: data.password } : {}),
    ...(data.displayName !== undefined ? { displayName: data.displayName } : {}),
    ...(data.disabled !== undefined ? { disableUser: data.disabled } : {}),
  });
}

export async function deleteAuthUser(uid: string): Promise<void> {
  if (shouldUseMockStore()) return;

  await adminRequest("/accounts:delete", { localId: uid });
}

export async function getAuthUser(uid: string): Promise<{
  uid: string;
  email: string;
  disabled: boolean;
} | null> {
  if (shouldUseMockStore()) {
    const doc = mockGetDocument<{ email?: string; deletedAt?: string | null }>("users", uid);
    if (!doc) return null;
    return {
      uid: doc.id,
      email: String(doc.email ?? ""),
      disabled: doc.deletedAt !== null && doc.deletedAt !== undefined,
    };
  }

  const result = await adminRequest<{
    users?: { localId: string; email: string; disabled?: boolean }[];
  }>("/accounts:lookup", { localId: [uid] });

  const user = result.users?.[0];
  if (!user) return null;

  return { uid: user.localId, email: user.email, disabled: Boolean(user.disabled) };
}

/** Bootstrap address for the first SUPER_ADMIN account. */
export function isSuperAdminEmail(email: string): boolean {
  const configured = (process.env.SUPER_ADMIN_EMAIL || "").toLowerCase().trim();
  if (!configured) return false;

  return email.toLowerCase().trim() === configured;
}
