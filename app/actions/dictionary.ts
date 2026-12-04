"use server";

import data from "@/assets/database/words.json";
import { Word } from "@/domains/dictionary/domain/word";
import { rateLimit } from "@/lib/rate-limit";

interface SearchFilters {
  query: string;
  category: string;
  minLength: number;
  maxLength: number;
  sortBy: "alphabetical" | "length" | "relevance";
}

/** Guards against scripted abuse of this public endpoint. */
const MAX_QUERY_LENGTH = 120;

export async function searchWords(filters: SearchFilters): Promise<Word[]> {
  // Public, unauthenticated server action: bound the work an anonymous caller
  // can request. Generous enough for interactive typing.
  const { ok } = await rateLimit("search-words", {
    limit: 60,
    windowMs: 60_000,
  });
  if (!ok) return [];

  const query = (filters.query ?? "").slice(0, MAX_QUERY_LENGTH);
  const category = (filters.category ?? "").slice(0, MAX_QUERY_LENGTH);
  const minLength = Number.isFinite(filters.minLength) ? filters.minLength : 0;
  const maxLength = Number.isFinite(filters.maxLength) ? filters.maxLength : 100;

  let filteredWords = data.words as Word[];

  if (query.trim()) {
    const normalizedQuery = query.toLowerCase();
    filteredWords = filteredWords.filter(
      (word) =>
        word.word.toLowerCase().includes(normalizedQuery) ||
        word.meanings.some((mean) => mean.toLowerCase().includes(normalizedQuery)) ||
        (word.description && word.description.toLowerCase().includes(normalizedQuery)),
    );
  }

  if (category) {
    filteredWords = filteredWords.filter((word) =>
      word.word.toLowerCase().startsWith(category.toLowerCase()),
    );
  }

  filteredWords = filteredWords.filter(
    (word) =>
      word.word.length >= minLength &&
      word.word.length <= maxLength,
  );

  switch (filters.sortBy) {
    case "alphabetical":
      filteredWords.sort((a, b) => a.word.localeCompare(b.word));
      break;
    case "length":
      filteredWords.sort((a, b) => a.word.length - b.word.length);
      break;
    case "relevance":
    default:
      break;
  }

  return filteredWords;
}
