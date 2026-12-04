import { getDocument, runQuery, setDocument, updateDocument } from "@/lib/firebase/client";
import { asDate } from "@/domains/blog/data-access/post.repository";
import { getUsers } from "@/domains/users/data-access/user.repository";

/**
 * Word revisions proposed by authors, awaiting moderation.
 *
 * The author (name/e-mail) is joined in memory from the cached users snapshot:
 * Firestore has no joins, and with a handful of editors this is free.
 */

export interface RevisionRecord {
  id: string;
  word: string;
  payload: Record<string, unknown>;
  status: "PENDING" | "APPROVED" | "REJECTED";
  authorId: string;
  comments: string | null;
  createdAt: Date;
  updatedAt: Date;
  author?: { name: string | null; email: string } | null;
}

const COLLECTION = "revisions";

function toRevision(doc: Record<string, unknown> & { id: string }): RevisionRecord {
  return {
    id: doc.id,
    word: String(doc.word ?? ""),
    payload: (doc.payload as Record<string, unknown>) ?? {},
    status: (doc.status as RevisionRecord["status"]) ?? "PENDING",
    authorId: String(doc.authorId ?? ""),
    comments: (doc.comments as string | null) ?? null,
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    updatedAt: asDate(doc.updatedAt) ?? new Date(0),
  };
}

export async function listRevisions(status?: string): Promise<RevisionRecord[]> {
  const docs = await runQuery<Record<string, unknown>>(COLLECTION, {
    orderBy: [{ field: "createdAt", direction: "ASCENDING" }],
  });

  const users = await getUsers();

  return docs
    .map(toRevision)
    .filter((revision) => (status ? revision.status === status : true))
    .map((revision) => {
      const author = users.find((user) => user.id === revision.authorId);
      return {
        ...revision,
        author: author ? { name: author.name, email: author.email } : null,
      };
    });
}

export async function getRevision(id: string): Promise<RevisionRecord | null> {
  const doc = await getDocument<Record<string, unknown>>(COLLECTION, id);
  return doc ? toRevision(doc) : null;
}

export async function createRevision(input: {
  word: string;
  payload: Record<string, unknown>;
  authorId: string;
  status?: "PENDING" | "APPROVED" | "REJECTED";
}): Promise<string> {
  const id = crypto.randomUUID();

  await setDocument(COLLECTION, id, {
    word: input.word,
    payload: input.payload,
    authorId: input.authorId,
    status: input.status ?? "PENDING",
    comments: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return id;
}

export async function updateRevision(
  id: string,
  data: Record<string, unknown>,
): Promise<void> {
  await updateDocument(COLLECTION, id, { ...data, updatedAt: new Date() });
}
