import { createHash } from "node:crypto";
import { getDocument, runQuery, setDocument, updateDocument, deleteDocument } from "@/lib/firebase/client";
import { asDate } from "@/domains/blog/data-access/post.repository";

/**
 * Searches that returned nothing.
 *
 * The document id is the hash of the query, so a repeated miss is an update of
 * one known document instead of a scan. The public write path is rate limited
 * by the action that calls it.
 */

export interface FailedSearchRecord {
  id: string;
  query: string;
  count: number;
  createdAt: Date;
  updatedAt: Date;
}

const COLLECTION = "failedSearches";

const hashQuery = (query: string) =>
  createHash("sha1").update(query).digest("hex").slice(0, 24);

function toFailedSearch(doc: Record<string, unknown> & { id: string }): FailedSearchRecord {
  return {
    id: doc.id,
    query: String(doc.query ?? ""),
    count: Number(doc.count ?? 0),
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    updatedAt: asDate(doc.updatedAt) ?? new Date(0),
  };
}

export async function listFailedSearches(): Promise<FailedSearchRecord[]> {
  const docs = await runQuery<Record<string, unknown>>(COLLECTION, {
    orderBy: [{ field: "count", direction: "DESCENDING" }],
  });

  return docs
    .map(toFailedSearch)
    .sort((a, b) => b.count - a.count);
}

export async function getFailedSearch(query: string): Promise<FailedSearchRecord | null> {
  const doc = await getDocument<Record<string, unknown>>(COLLECTION, hashQuery(query));
  return doc ? toFailedSearch(doc) : null;
}

export async function recordFailedSearch(query: string): Promise<void> {
  const id = hashQuery(query);
  const existing = await getDocument<Record<string, unknown>>(COLLECTION, id);
  const now = new Date();

  if (existing) {
    await updateDocument(COLLECTION, id, {
      count: Number(existing.count ?? 0) + 1,
      updatedAt: now,
    });
    return;
  }

  await setDocument(COLLECTION, id, {
    query,
    count: 1,
    createdAt: now,
    updatedAt: now,
  });
}

export async function deleteFailedSearch(id: string): Promise<void> {
  await deleteDocument(COLLECTION, id);
}
