import { getDocument, runQuery, setDocument, updateDocument, deleteDocument } from "@/lib/firebase/client";
import { asDate } from "@/domains/blog/data-access/post.repository";

/**
 * Newsletter subscribers are keyed by the normalised e-mail.
 *
 * Using the e-mail as the document id turns "is this address subscribed?" into
 * a single document read (or a blind write) instead of a query, and makes the
 * unique constraint a property of the database rather than of the code.
 */

export interface Subscriber {
  id: string;
  email: string;
  status: string;
  createdAt: Date;
  deletedAt: Date | null;
  unsubscribeToken?: string | null;
}

const COLLECTION = "newsletter";

const normalize = (email: string) => email.trim().toLowerCase();

function toSubscriber(doc: Record<string, unknown> & { id: string }): Subscriber {
  return {
    id: doc.id,
    email: String(doc.email ?? doc.id),
    status: String(doc.status ?? "activated"),
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    deletedAt: asDate(doc.deletedAt),
    unsubscribeToken: (doc.unsubscribeToken as string | null) ?? null,
  };
}

export async function listAllSubscribers(): Promise<Subscriber[]> {
  const docs = await runQuery<Record<string, unknown>>(COLLECTION, {
    orderBy: [{ field: "createdAt", direction: "DESCENDING" }],
  });

  return docs
    .map(toSubscriber)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function listSubscribers(): Promise<Subscriber[]> {
  return (await listAllSubscribers()).filter(
    (subscriber) => subscriber.deletedAt === null,
  );
}

export async function getSubscriber(email: string): Promise<Subscriber | null> {
  const doc = await getDocument<Record<string, unknown>>(COLLECTION, normalize(email));
  return doc ? toSubscriber(doc) : null;
}

export async function createSubscriber(
  email: string,
  data: { status?: string; unsubscribeToken?: string | null } = {},
): Promise<string> {
  const id = normalize(email);

  await setDocument(COLLECTION, id, {
    email: id,
    status: data.status ?? "activated",
    unsubscribeToken: data.unsubscribeToken ?? null,
    createdAt: new Date(),
    deletedAt: null,
  });

  return id;
}

export async function updateSubscriber(
  email: string,
  data: Record<string, unknown>,
): Promise<void> {
  await updateDocument(COLLECTION, normalize(email), data);
}

export async function removeSubscriber(email: string): Promise<void> {
  await deleteDocument(COLLECTION, normalize(email));
}
