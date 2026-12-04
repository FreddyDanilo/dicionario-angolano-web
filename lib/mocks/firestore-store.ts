import type { QueryFilter, QueryOptions, WriteOperation } from "@/lib/firebase/client";
import { createSeedData, type MockCollections } from "./seed-data";

/**
 * In-memory + local JSON file mock store mimicking the Firestore REST client.
 *
 * Persists mutations to `.demo-data.json` (gitignored) during local dev so
 * edits in the dashboard survive Next.js hot reloads and page refreshes.
 * Falls back gracefully to pure in-memory storage on read-only filesystems or
 * non-Node runtimes (never imports `node:fs` statically so client bundles stay clean).
 */

type NodeFs = typeof import("fs");
type NodePath = typeof import("path");

function getNodeModules(): { fs: NodeFs; path: NodePath } | null {
  if (typeof window !== "undefined") return null;
  if (typeof process === "undefined" || !process.versions?.node) return null;
  try {
    const req = Function("return require")() as NodeRequire;
    return { fs: req("fs") as NodeFs, path: req("path") as NodePath };
  } catch {
    return null;
  }
}

const globalStore = globalThis as unknown as {
  __angolinoMockDb?: MockCollections;
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function normalizeValue(value: unknown): unknown {
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(normalizeValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, normalizeValue(v)]),
    );
  }
  return value;
}

function loadStore(): MockCollections {
  if (globalStore.__angolinoMockDb) {
    return globalStore.__angolinoMockDb;
  }

  if (process.env.NODE_ENV !== "test") {
    const node = getNodeModules();
    if (node) {
      try {
        const persistFile = node.path.join(process.cwd(), ".demo-data.json");
        if (node.fs.existsSync(persistFile)) {
          const raw = node.fs.readFileSync(persistFile, "utf8");
          const parsed = JSON.parse(raw) as MockCollections;
          if (parsed && typeof parsed === "object") {
            globalStore.__angolinoMockDb = parsed;
            return globalStore.__angolinoMockDb;
          }
        }
      } catch {
        // Ignore corrupt/unreadable cache file and re-seed cleanly.
      }
    }
  }

  globalStore.__angolinoMockDb = createSeedData();
  return globalStore.__angolinoMockDb;
}

function saveStore(store: MockCollections): void {
  globalStore.__angolinoMockDb = store;
  if (process.env.NODE_ENV === "test") return;

  const node = getNodeModules();
  if (!node) return;

  try {
    const persistFile = node.path.join(process.cwd(), ".demo-data.json");
    node.fs.writeFileSync(persistFile, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Read-only filesystem (e.g. serverless preview): keep in memory only.
  }
}

export function resetMockStore(): void {
  const fresh = createSeedData();
  saveStore(fresh);
}

function getCollection(collection: string): Record<string, Record<string, unknown>> {
  const store = loadStore();
  if (!store[collection]) store[collection] = {};
  return store[collection];
}

function matchesFilter(doc: Record<string, unknown>, filter: QueryFilter): boolean {
  const actual = doc[filter.field];
  const expected = normalizeValue(filter.value);

  switch (filter.op) {
    case "EQUAL":
      return actual === expected;
    case "NOT_EQUAL":
      return actual !== expected;
    case "LESS_THAN":
      return (actual as number | string) < (expected as number | string);
    case "LESS_THAN_OR_EQUAL":
      return (actual as number | string) <= (expected as number | string);
    case "GREATER_THAN":
      return (actual as number | string) > (expected as number | string);
    case "GREATER_THAN_OR_EQUAL":
      return (actual as number | string) >= (expected as number | string);
    case "ARRAY_CONTAINS":
      return Array.isArray(actual) && actual.includes(expected);
    case "ARRAY_CONTAINS_ANY":
      return (
        Array.isArray(actual) &&
        Array.isArray(expected) &&
        expected.some((item) => actual.includes(item))
      );
    case "IN":
      return Array.isArray(expected) && expected.includes(actual);
    default:
      return true;
  }
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a === null || a === undefined) return -1;
  if (b === null || b === undefined) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

export function mockGetDocument<T>(collection: string, id: string): (T & { id: string }) | null {
  const col = getCollection(collection);
  const doc = col[id];
  if (!doc) return null;
  return clone({ ...doc, id }) as T & { id: string };
}

export function mockRunQuery<T>(
  collection: string,
  options: QueryOptions = {},
): (T & { id: string })[] {
  const col = getCollection(collection);
  let docs = Object.entries(col).map(([id, data]) => ({ ...clone(data), id }));

  if (options.where?.length) {
    docs = docs.filter((doc) => options.where!.every((filter) => matchesFilter(doc, filter)));
  }

  if (options.orderBy?.length) {
    docs.sort((a, b) => {
      for (const order of options.orderBy!) {
        const cmp = compareValues(a[order.field], b[order.field]);
        if (cmp !== 0) {
          return order.direction === "DESCENDING" ? -cmp : cmp;
        }
      }
      return 0;
    });
  }

  if (options.limit && options.limit > 0) {
    docs = docs.slice(0, options.limit);
  }

  if (options.select?.length) {
    docs = docs.map((doc) => {
      const projected: Record<string, unknown> = { id: doc.id };
      for (const field of options.select!) {
        if (field in doc) projected[field] = doc[field];
      }
      return projected as typeof doc;
    });
  }

  return docs as (T & { id: string })[];
}

export function mockCreateDocument<T>(collection: string, data: T, id?: string): string {
  const store = loadStore();
  if (!store[collection]) store[collection] = {};
  const docId = id ?? globalThis.crypto.randomUUID();
  store[collection][docId] = {
    ...(normalizeValue(data) as Record<string, unknown>),
    id: docId,
  };
  saveStore(store);
  return docId;
}

export function mockSetDocument<T>(collection: string, id: string, data: T): void {
  const store = loadStore();
  if (!store[collection]) store[collection] = {};
  store[collection][id] = {
    ...(normalizeValue(data) as Record<string, unknown>),
    id,
  };
  saveStore(store);
}

export function mockUpdateDocument(
  collection: string,
  id: string,
  data: Record<string, unknown>,
): void {
  const store = loadStore();
  if (!store[collection]) store[collection] = {};
  const existing = store[collection][id] ?? { id };
  store[collection][id] = {
    ...existing,
    ...(normalizeValue(data) as Record<string, unknown>),
    id,
  };
  saveStore(store);
}

export function mockDeleteDocument(collection: string, id: string): void {
  const store = loadStore();
  if (store[collection]) {
    delete store[collection][id];
    saveStore(store);
  }
}

export function mockCommitWrites(operations: WriteOperation[]): void {
  const store = loadStore();

  for (const op of operations) {
    if (!store[op.collection]) store[op.collection] = {};

    switch (op.type) {
      case "delete":
        delete store[op.collection][op.id];
        break;
      case "increment": {
        const current = store[op.collection][op.id] ?? { id: op.id };
        const prev = Number(current[op.field] ?? 0);
        store[op.collection][op.id] = {
          ...current,
          [op.field]: prev + op.amount,
        };
        break;
      }
      case "update": {
        const existing = store[op.collection][op.id] ?? { id: op.id };
        store[op.collection][op.id] = {
          ...existing,
          ...(normalizeValue(op.data) as Record<string, unknown>),
          id: op.id,
        };
        break;
      }
      case "set":
      default:
        store[op.collection][op.id] = {
          ...(normalizeValue(op.data) as Record<string, unknown>),
          id: op.id,
        };
        break;
    }
  }

  saveStore(store);
}
