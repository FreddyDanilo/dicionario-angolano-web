import { unstable_cache } from "next/cache";
import {
  runQuery,
  setDocument,
  updateDocument,
  deleteDocument,
} from "@/lib/firebase/client";
import type { Role } from "@/lib/auth";
import { asDate } from "@/domains/blog/data-access/post.repository";

/**
 * Users live in `users/{uid}`.
 *
 * After the Firebase Auth migration the document id is the Firebase UID, which
 * is also what the session JWT carries as `sub`. The password is no longer
 * stored here - Firebase Auth owns it.
 */

export interface UserRecord {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  avatarUrl: string | null;
  /** Google subject claim, linked on the first "Continue with Google". */
  firebaseUid: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

const COLLECTION = "users";

type SerializedUser = Omit<UserRecord, "createdAt" | "updatedAt" | "deletedAt"> & {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

function toUser(doc: Record<string, unknown> & { id: string }): UserRecord {
  return {
    id: doc.id,
    email: String(doc.email ?? ""),
    name: (doc.name as string | null) ?? null,
    role: (doc.role as Role) ?? "AUTHOR",
    avatarUrl: (doc.avatarUrl as string | null) ?? null,
    firebaseUid: (doc.firebaseUid as string | null) ?? null,
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    updatedAt: asDate(doc.updatedAt) ?? new Date(0),
    deletedAt: asDate(doc.deletedAt),
  };
}

async function fetchUsers(): Promise<SerializedUser[]> {
  const docs = await runQuery<Record<string, unknown>>(COLLECTION, {
    orderBy: [{ field: "createdAt", direction: "DESCENDING" }],
  });

  return docs.map(toUser).map((user) => ({
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
    deletedAt: user.deletedAt?.toISOString() ?? null,
  }));
}

export const listUsers = unstable_cache(fetchUsers, ["users-snapshot"], {
  tags: ["users"],
  revalidate: false,
});

export async function getUsers(): Promise<UserRecord[]> {
  return (await listUsers()).map((user) => ({
    ...user,
    createdAt: new Date(user.createdAt),
    updatedAt: new Date(user.updatedAt),
    deletedAt: user.deletedAt ? new Date(user.deletedAt) : null,
  }));
}

export async function getUserById(id: string): Promise<UserRecord | null> {
  return (await getUsers()).find((user) => user.id === id) ?? null;
}

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const normalized = email.trim().toLowerCase();
  return (await getUsers()).find((user) => user.email.toLowerCase() === normalized) ?? null;
}

export async function getActiveUsers(): Promise<UserRecord[]> {
  return (await getUsers()).filter((user) => user.deletedAt === null);
}

export async function createUserDoc(user: {
  id: string;
  email: string;
  name?: string | null;
  role: Role;
  avatarUrl?: string | null;
}): Promise<void> {
  const now = new Date();

  await setDocument(COLLECTION, user.id, {
    email: user.email.toLowerCase(),
    name: user.name ?? null,
    role: user.role,
    avatarUrl: user.avatarUrl ?? null,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  });
}

export async function updateUserDoc(
  id: string,
  data: Record<string, unknown>,
): Promise<void> {
  await updateDocument(COLLECTION, id, { ...data, updatedAt: new Date() });
}

export async function deleteUserDoc(id: string): Promise<void> {
  await deleteDocument(COLLECTION, id);
}
