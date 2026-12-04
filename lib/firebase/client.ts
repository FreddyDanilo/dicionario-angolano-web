import { getFirebaseConfig } from "./config";
import { getAccessToken } from "./token";
import { decodeFields, documentId, encodeFields, type FirestoreValue } from "./codec";
import { shouldUseMockStore } from "@/lib/mocks/demo-mode";
import {
  mockCommitWrites,
  mockCreateDocument,
  mockDeleteDocument,
  mockGetDocument,
  mockRunQuery,
  mockSetDocument,
  mockUpdateDocument,
} from "@/lib/mocks/firestore-store";

/**
 * Minimal Firestore REST client (Admin credentials).
 *
 * Only the operations this project needs are implemented; each one maps 1:1 to
 * a documented endpoint, which keeps the surface auditable and the bundle
 * small (no gRPC, no 19 MB query engine on the serverless function).
 */

export interface FirestoreDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
  createTime?: string;
  updateTime?: string;
}

export interface QueryOptions {
  /** Field paths to fetch. Omitting `content` is what keeps list pages cheap. */
  select?: string[];
  limit?: number;
  orderBy?: { field: string; direction: "ASCENDING" | "DESCENDING" }[];
  where?: QueryFilter[];
  startAfter?: Record<string, unknown>;
}

export type QueryFilter = {
  field: string;
  op:
    | "EQUAL"
    | "NOT_EQUAL"
    | "LESS_THAN"
    | "LESS_THAN_OR_EQUAL"
    | "GREATER_THAN"
    | "GREATER_THAN_OR_EQUAL"
    | "ARRAY_CONTAINS"
    | "ARRAY_CONTAINS_ANY"
    | "IN";
  value: unknown;
};

function baseUrl(): string {
  const config = getFirebaseConfig();
  if (!config) throw new Error("[firestore] Firebase is not configured");
  return `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents`;
}

async function request<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const token = await getAccessToken();

  const response = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });

  if (response.status === 401 && retry) {
    const { resetAccessTokenCache } = await import("./token");
    resetAccessTokenCache();
    return request<T>(path, init, false);
  }

  if (response.status === 404) {
    return null as T;
  }

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`[firestore] ${init.method ?? "GET"} ${path} -> ${response.status}: ${detail}`);
  }

  if (response.status === 204) return undefined as T;

  return (await response.json()) as T;
}

function toDocument<T>(doc: FirestoreDocument): T & { id: string } {
  return { ...(decodeFields(doc.fields ?? {}) as T), id: documentId(doc.name) };
}

function buildStructuredQuery(collection: string, options: QueryOptions = {}) {
  const where = options.where ?? [];

  const filters = where.map((filter) => ({
    fieldFilter: {
      field: { fieldPath: filter.field },
      op: filter.op,
      value: encodeFields({ v: filter.value }).v,
    },
  }));

  return {
    from: [{ collectionId: collection }],
    ...(options.select
      ? { select: { fields: options.select.map((fieldPath) => ({ fieldPath })) } }
      : {}),
    ...(filters.length === 1
      ? { where: filters[0] }
      : filters.length > 1
        ? { where: { compositeFilter: { op: "AND", filters } } }
        : {}),
    ...(options.orderBy
      ? {
          orderBy: options.orderBy.map((order) => ({
            field: { fieldPath: order.field },
            direction: order.direction,
          })),
        }
      : {}),
    ...(options.limit ? { limit: options.limit } : {}),
    ...(options.startAfter
      ? {
          startAfter: {
            fields: encodeFields(
              Object.fromEntries(
                (options.orderBy ?? [{ field: "createdAt", direction: "DESCENDING" }]).map(
                  (order) => [order.field, options.startAfter?.[order.field]],
                ),
              ),
            ),
          },
        }
      : {}),
  };
}

export async function getDocument<T>(collection: string, id: string): Promise<(T & { id: string }) | null> {
  if (shouldUseMockStore()) return mockGetDocument<T>(collection, id);
  const doc = await request<FirestoreDocument | null>(`/${collection}/${encodeURIComponent(id)}`);
  return doc ? toDocument<T>(doc) : null;
}

export async function runQuery<T>(collection: string, options: QueryOptions = {}): Promise<(T & { id: string })[]> {
  if (shouldUseMockStore()) return mockRunQuery<T>(collection, options);
  const payload = {
    structuredQuery: buildStructuredQuery(collection, options),
  };

  const result = await request<{ document?: FirestoreDocument }[]>("/:runQuery", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!result) return [];

  return result
    .filter((entry) => entry.document)
    .map((entry) => toDocument<T>(entry.document as FirestoreDocument));
}

export async function listDocuments<T>(
  collection: string,
  options: QueryOptions = {},
): Promise<(T & { id: string })[]> {
  return runQuery<T>(collection, options);
}

export async function createDocument<T>(
  collection: string,
  data: T,
  id?: string,
): Promise<string> {
  if (shouldUseMockStore()) return mockCreateDocument<T>(collection, data, id);
  const query = id ? `?documentId=${encodeURIComponent(id)}` : "";
  const created = await request<FirestoreDocument>(`/${collection}${query}`, {
    method: "POST",
    body: JSON.stringify({ fields: encodeFields(data as Record<string, unknown>) }),
  });
  return documentId(created.name);
}

/** Creates or fully replaces a document. */
export async function setDocument<T>(collection: string, id: string, data: T): Promise<void> {
  if (shouldUseMockStore()) {
    mockSetDocument<T>(collection, id, data);
    return;
  }
  await request(`/${collection}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ fields: encodeFields(data as Record<string, unknown>) }),
  });
}

/** Merges the given fields, leaving the rest untouched. */
export async function updateDocument(
  collection: string,
  id: string,
  data: Record<string, unknown>,
): Promise<void> {
  if (shouldUseMockStore()) {
    mockUpdateDocument(collection, id, data);
    return;
  }
  const mask = Object.keys(data)
    .map((field) => `updateMask.fieldPaths=${encodeURIComponent(field)}`)
    .join("&");

  await request(`/${collection}/${encodeURIComponent(id)}?${mask}`, {
    method: "PATCH",
    body: JSON.stringify({ fields: encodeFields(data) }),
  });
}

export async function deleteDocument(collection: string, id: string): Promise<void> {
  if (shouldUseMockStore()) {
    mockDeleteDocument(collection, id);
    return;
  }
  await request(`/${collection}/${encodeURIComponent(id)}`, { method: "DELETE" });
}

/** Atomic increment without reading the document (1 write, 0 reads). */
export async function incrementField(
  collection: string,
  id: string,
  field: string,
  amount = 1,
): Promise<void> {
  await commitWrites([{ type: "increment", collection, id, field, amount }]);
}

export type WriteOperation =
  | { type: "set"; collection: string; id: string; data: Record<string, unknown> }
  | {
      type: "update";
      collection: string;
      id: string;
      data: Record<string, unknown>;
    }
  | { type: "delete"; collection: string; id: string }
  | {
      type: "increment";
      collection: string;
      id: string;
      field: string;
      amount: number;
    };

/**
 * Commits several writes atomically (all or nothing).
 *
 * This is how a post save keeps its denormalised category counters consistent
 * without paying a read: the mask carries the post fields, the transforms
 * carry the `postCount` deltas.
 */
export async function commitWrites(operations: WriteOperation[]): Promise<void> {
  if (shouldUseMockStore()) {
    mockCommitWrites(operations);
    return;
  }
  const config = getFirebaseConfig();
  if (!config) throw new Error("[firestore] Firebase is not configured");

  const prefix = `projects/${config.projectId}/databases/(default)/documents`;

  const writes = operations.map((operation) => {
    const document = `${prefix}/${operation.collection}/${encodeURIComponent(operation.id)}`;

    switch (operation.type) {
      case "delete":
        return { delete: document };
      case "increment":
        return {
          transform: {
            document,
            fieldTransforms: [
              {
                fieldPath: operation.field,
                increment: { integerValue: String(operation.amount) },
              },
            ],
          },
        };
      case "update":
        return {
          update: {
            name: document,
            fields: encodeFields(operation.data),
          },
          updateMask: { fieldPaths: Object.keys(operation.data) },
        };
      case "set":
      default:
        return {
          update: {
            name: document,
            fields: encodeFields(operation.data),
          },
        };
    }
  });

  await request("/:commit", {
    method: "POST",
    body: JSON.stringify({ writes }),
  });
}
