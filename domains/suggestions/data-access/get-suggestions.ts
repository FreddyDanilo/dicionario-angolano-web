import { listSuggestions } from "./suggestion.repository";

export interface Suggestion {
  id: string;
  word: string;
  name: string;
  email: string | null;
  suggestion: string;
  status: "APPROVED" | "DISCARDED" | "PENDING";
  createdAt: Date;
}

export async function getSuggestions(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  const page = params?.page || 1;
  const limit = params?.limit || 20;
  const statusFilter = params?.status || "all";

  const all = await listSuggestions();
  const filtered =
    statusFilter === "all"
      ? all
      : all.filter((suggestion) => suggestion.status === statusFilter);

  const start = (page - 1) * limit;

  const suggestions: Suggestion[] = filtered.slice(start, start + limit).map((data) => ({
    id: data.id,
    word: data.word,
    name: data.name,
    email: data.email,
    suggestion: data.suggestion,
    status: data.status,
    createdAt: data.createdAt,
  }));

  return {
    suggestions,
    total: filtered.length,
    totalPages: Math.ceil(filtered.length / limit),
  };
}
