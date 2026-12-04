/**
 * One-shot migration: SQLite (`prisma/prod.db`) -> Firestore + Firebase Auth.
 *
 * Usage:
 *   npx tsx --env-file=.env --env-file=.env.local scripts/migrate-to-firestore.ts --dry-run
 *   npx tsx --env-file=.env --env-file=.env.local scripts/migrate-to-firestore.ts
 *
 * Design notes
 * ------------
 * - Users are imported into Firebase Auth with their existing bcrypt hash, so
 *   nobody has to reset a password. The Firebase `localId` is the old cuid, so
 *   every `creatorId` keeps pointing at a real user.
 * - The configured SUPER_ADMIN_EMAIL account is promoted to SUPER_ADMIN.
 * - Firestore writes go through batched commits (400 writes per request); the
 *   script is idempotent, so re-running overwrites the same documents.
 */
import { DatabaseSync } from "node:sqlite";
import { commitWrites, type WriteOperation } from "../lib/firebase/client";
import { getAccessToken } from "../lib/firebase/token";

const DRY_RUN = process.argv.includes("--dry-run");
const DB_PATH = "prisma/prod.db";
const SUPER_ADMIN_EMAIL = (process.env.SUPER_ADMIN_EMAIL || "").toLowerCase().trim();
const LEGACY_SUPER_ADMIN_EMAIL = (process.env.LEGACY_SUPER_ADMIN_EMAIL || "").toLowerCase().trim();

type Row = Record<string, any>;

const db = new DatabaseSync(DB_PATH, { readOnly: true });
const all = (sql: string): Row[] => db.prepare(sql).all() as Row[];

const users = all("SELECT * FROM User");
const categories = all("SELECT * FROM Category");
const posts = all("SELECT * FROM Post");
const links = all('SELECT * FROM "_CategoryToPost"');
const subscribers = all("SELECT * FROM NewsletterSubscription");
const suggestions = all("SELECT * FROM Suggestion");
const revisions = all("SELECT * FROM WordRevision");
const failedSearches = all("SELECT * FROM FailedSearch");

/** Stored as a real Firestore timestamp so range queries and ordering work. */
function iso(value: unknown): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

function categoriesFor(postId: number) {
  const ids = links.filter((link) => Number(link.B) === postId).map((link) => Number(link.A));
  return categories
    .filter((category) => ids.includes(Number(category.id)))
    .map((category) => ({
      id: Number(category.id),
      name: String(category.name),
      slug: String(category.slug),
      postCount: Number(category.postCount ?? 0),
      deletedAt: iso(category.deletedAt),
    }));
}

const firestoreWrites: WriteOperation[] = [];

for (const category of categories) {
  firestoreWrites.push({
    type: "set",
    collection: "categories",
    id: String(category.id),
    data: {
      id: Number(category.id),
      name: String(category.name),
      slug: String(category.slug),
      postCount: Number(category.postCount ?? 0),
      deletedAt: iso(category.deletedAt),
    },
  });
}

for (const post of posts) {
  firestoreWrites.push({
    type: "set",
    collection: "posts",
    id: String(post.id),
    data: {
      id: Number(post.id),
      title: String(post.title ?? ""),
      slug: String(post.slug ?? ""),
      coverUrl: String(post.coverUrl ?? ""),
      content: String(post.content ?? ""),
      resume: String(post.resume ?? ""),
      authorName: String(post.authorName ?? ""),
      creatorId: post.creatorId ?? null,
      categories: categoriesFor(Number(post.id)),
      createdAt: iso(post.createdAt),
      updatedAt: iso(post.updatedAt),
      updatedContentAt: iso(post.updatedContentAt),
      deletedAt: iso(post.deletedAt),
    },
  });
}

for (const subscriber of subscribers) {
  const email = String(subscriber.email ?? "").toLowerCase();
  if (!email) continue;

  firestoreWrites.push({
    type: "set",
    collection: "newsletter",
    id: email,
    data: {
      email,
      status: String(subscriber.status ?? "activated"),
      createdAt: iso(subscriber.createdAt),
      deletedAt: iso(subscriber.deletedAt),
      unsubscribeToken: null,
    },
  });
}

for (const suggestion of suggestions) {
  firestoreWrites.push({
    type: "set",
    collection: "suggestions",
    id: String(suggestion.id),
    data: {
      word: String(suggestion.word ?? ""),
      name: String(suggestion.name ?? ""),
      email: suggestion.email ?? null,
      suggestion: String(suggestion.suggestion ?? ""),
      status: String(suggestion.status ?? "PENDING"),
      createdAt: iso(suggestion.createdAt),
      deletedAt: iso(suggestion.deletedAt),
    },
  });
}

for (const revision of revisions) {
  firestoreWrites.push({
    type: "set",
    collection: "revisions",
    id: String(revision.id),
    data: {
      word: String(revision.word ?? ""),
      payload: safeJson(revision.payload),
      authorId: String(revision.authorId ?? ""),
      comments: revision.comments ?? null,
      status: String(revision.status ?? "PENDING"),
      createdAt: iso(revision.createdAt),
      updatedAt: iso(revision.updatedAt),
    },
  });
}

for (const search of failedSearches) {
  firestoreWrites.push({
    type: "set",
    collection: "failedSearches",
    id: String(search.id),
    data: {
      query: String(search.query ?? ""),
      count: Number(search.count ?? 0),
      createdAt: iso(search.createdAt),
      updatedAt: iso(search.updatedAt),
    },
  });
}

function safeJson(value: unknown): Record<string, unknown> {
  if (!value) return {};
  try {
    const parsed = JSON.parse(String(value));
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch {
    return {};
  }
}

async function importUsers(): Promise<Record<string, string>> {
  const idMap: Record<string, string> = {};

  for (const user of users) {
    const legacyEmail = String(user.email ?? "").toLowerCase();
    const email =
      legacyEmail === LEGACY_SUPER_ADMIN_EMAIL ? SUPER_ADMIN_EMAIL : legacyEmail;

    if (!email || !user.password) continue;

    if (DRY_RUN) {
      idMap[String(user.id)] = String(user.id);
      continue;
    }

    const result = await importOne({
      localId: String(user.id),
      email,
      passwordHash: String(user.password),
      displayName: String(user.name ?? ""),
    });

    idMap[String(user.id)] = result;

    firestoreWrites.push({
      type: "set",
      collection: "users",
      id: result,
      data: {
        email,
        name: user.name ?? null,
        role:
          email === SUPER_ADMIN_EMAIL ? "SUPER_ADMIN" : String(user.role ?? "AUTHOR"),
        avatarUrl: user.avatarUrl ?? null,
        createdAt: iso(user.createdAt),
        updatedAt: iso(user.updatedAt),
        deletedAt: iso(user.deletedAt),
      },
    });
  }

  return idMap;
}

async function importOne(user: {
  localId: string;
  email: string;
  passwordHash: string;
  displayName: string;
}): Promise<string> {
  const token = await getAccessToken();
  const projectId = process.env.FIREBASE_PROJECT_ID!;
  const api = `https://identitytoolkit.googleapis.com/v1/projects/${projectId}`;

  const hash = user.passwordHash;
  const rounds = Number(hash.split("$")[2] ?? 10);

  const response = await fetch(`${api}/accounts:batchCreate`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      users: [
        {
          localId: user.localId,
          email: user.email,
          displayName: user.displayName,
          passwordHash: Buffer.from(hash, "utf8").toString("base64"),
        },
      ],
      hashAlgorithm: "BCRYPT",
      rounds,
    }),
  });

  const payload = (await response.json()) as {
    error?: { index: number; message: string }[];
  };

  if (response.ok && !payload.error?.length) {
    return user.localId;
  }

  const message = payload.error?.[0]?.message ?? "unknown";

  if (message.includes("DUPLICATE_EMAIL") || message.includes("EMAIL_EXISTS")) {
    const existing = await lookupByEmail(user.email);
    if (existing) return existing;
  }

  // Last resort: create the account without the legacy password.
  const created = await fetch(`${api}/accounts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: user.email,
      displayName: user.displayName,
      password: `tmp-${Math.random().toString(36).slice(2)}-${Date.now()}`,
    }),
  });

  const createdPayload = (await created.json()) as { localId?: string; error?: { message: string } };

  if (!created.ok || !createdPayload.localId) {
    throw new Error(
      `could not import ${user.email}: ${message} / ${createdPayload.error?.message}`,
    );
  }

  console.warn(`[migrate] ${user.email} created without the legacy password`);
  return createdPayload.localId;
}

async function lookupByEmail(email: string): Promise<string | null> {
  const token = await getAccessToken();
  const projectId = process.env.FIREBASE_PROJECT_ID!;

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:lookup`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email: [email] }),
    },
  );

  const payload = (await response.json()) as { users?: { localId: string }[] };
  return payload.users?.[0]?.localId ?? null;
}

async function main() {
  console.log(
    `[migrate] users=${users.length} posts=${posts.length} categories=${categories.length} ` +
      `subscribers=${subscribers.length} suggestions=${suggestions.length} ` +
      `revisions=${revisions.length} failedSearches=${failedSearches.length}`,
  );

  if (DRY_RUN) {
    console.log("[migrate] dry run - nothing written");
    return;
  }

  const idMap = await importUsers();

  // Remap creatorId if an account had to be recreated with a new uid.
  for (const write of firestoreWrites) {
    if (write.type !== "set" || write.collection !== "posts") continue;
    const creatorId = write.data.creatorId as string | null;
    if (creatorId && idMap[creatorId]) write.data.creatorId = idMap[creatorId];
  }

  const chunkSize = 400;
  let written = 0;

  for (let index = 0; index < firestoreWrites.length; index += chunkSize) {
    const chunk = firestoreWrites.slice(index, index + chunkSize);
    await commitWrites(chunk);
    written += chunk.length;
    console.log(`[migrate] committed ${written}/${firestoreWrites.length}`);
  }

  console.log("[migrate] done");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
