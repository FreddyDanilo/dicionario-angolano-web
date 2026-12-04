"use server";

import { unstable_rethrow } from "next/navigation";
import { verifyRole } from "@/lib/auth-server";
import { rateLimit } from "@/lib/rate-limit";
import {
  listFailedSearches,
  recordFailedSearch,
} from "@/domains/dictionary/data-access/failed-search.repository";

const MAX_QUERY_LENGTH = 100;

/**
 * Records a search that returned no results.
 *
 * This is reachable from the public search UI, so it stays unauthenticated but
 * is rate-limited and length-capped. The document id is the query hash, so a
 * repeated miss updates one document instead of growing the collection.
 */
export async function logFailedSearch(query: string) {
  try {
    if (typeof query !== "string") return;

    const normalizedQuery = query.toLowerCase().trim();

    if (normalizedQuery.length === 0 || normalizedQuery.length > MAX_QUERY_LENGTH) {
      return;
    }

    const { ok } = await rateLimit("failed-search", {
      limit: 20,
      windowMs: 60_000,
    });
    if (!ok) return;

    await recordFailedSearch(normalizedQuery);
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error logging failed search:", error);
  }
}

/**
 * SECURITY: reads every logged user query. Previously had no internal auth
 * check - the dashboard page guard does not protect a server action, because
 * actions are directly callable HTTP endpoints.
 */
export async function getFailedSearches(params?: {
  page?: number;
  limit?: number;
  q?: string;
}) {
  try {
    await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

    const page = Math.max(1, Number(params?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(params?.limit) || 20));
    const q = typeof params?.q === "string" ? params.q.slice(0, MAX_QUERY_LENGTH) : "";

    const all = await listFailedSearches();
    const filtered = q
      ? all.filter((search) => search.query.toLowerCase().includes(q.toLowerCase()))
      : all;

    const start = (page - 1) * limit;

    return {
      success: true,
      searches: filtered.slice(start, start + limit),
      total: filtered.length,
      totalPages: Math.ceil(filtered.length / limit),
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error fetching failed searches:", error);
    return { success: false, searches: [], total: 0, totalPages: 0 };
  }
}
