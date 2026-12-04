import { getDocument, runQuery, setDocument, updateDocument, deleteDocument } from "@/lib/firebase/client";
import { asDate } from "@/domains/blog/data-access/post.repository";

export interface SuggestionRecord {
  id: string;
  word: string;
  name: string;
  email: string | null;
  suggestion: string;
  status: "APPROVED" | "DISCARDED" | "PENDING";
  createdAt: Date;
  deletedAt: Date | null;
}

const COLLECTION = "suggestions";

function toSuggestion(doc: Record<string, unknown> & { id: string }): SuggestionRecord {
  return {
    id: doc.id,
    word: String(doc.word ?? ""),
    name: String(doc.name ?? ""),
    email: (doc.email as string | null) ?? null,
    suggestion: String(doc.suggestion ?? ""),
    status: (doc.status as SuggestionRecord["status"]) ?? "PENDING",
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    deletedAt: asDate(doc.deletedAt),
  };
}

export async function listSuggestions(): Promise<SuggestionRecord[]> {
  const docs = await runQuery<Record<string, unknown>>(COLLECTION, {
    orderBy: [{ field: "createdAt", direction: "DESCENDING" }],
  });

  return docs
    .map(toSuggestion)
    .filter((suggestion) => suggestion.deletedAt === null)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getSuggestion(id: string): Promise<SuggestionRecord | null> {
  const doc = await getDocument<Record<string, unknown>>(COLLECTION, id);
  return doc ? toSuggestion(doc) : null;
}

export async function createSuggestion(input: {
  word: string;
  name: string;
  email?: string | null;
  suggestion: string;
}): Promise<string> {
  const id = crypto.randomUUID();

  await setDocument(COLLECTION, id, {
    word: input.word,
    name: input.name,
    email: input.email ?? null,
    suggestion: input.suggestion,
    status: "PENDING",
    createdAt: new Date(),
    deletedAt: null,
  });

  return id;
}

export async function updateSuggestion(
  id: string,
  data: Record<string, unknown>,
): Promise<void> {
  await updateDocument(COLLECTION, id, data);
}

export async function deleteSuggestion(id: string): Promise<void> {
  await deleteDocument(COLLECTION, id);
}
