"use server";

import data from "@/assets/database/words.json";
import { Word } from "@/interfaces/word";

interface SearchFilters {
  query: string;
  category: string;
  minLength: number;
  maxLength: number;
  sortBy: "alphabetical" | "length" | "relevance";
}

export async function searchWords(filters: SearchFilters): Promise<Word[]> {

  let filteredWords = data.words as Word[];

  if (filters.query.trim()) {
    const query = filters.query.toLowerCase();
    filteredWords = filteredWords.filter(
      (word) =>
        word.word.toLowerCase().includes(query) ||
        word.means.some((mean) => mean.toLowerCase().includes(query)) ||
        (word.description && word.description.toLowerCase().includes(query))
    );
  }

  if (filters.category) {
    filteredWords = filteredWords.filter((word) =>
      word.word.toLowerCase().startsWith(filters.category.toLowerCase())
    );
  }

  filteredWords = filteredWords.filter(
    (word) =>
      word.word.length >= filters.minLength &&
      word.word.length <= filters.maxLength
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

export async function getRandomWordsAction(size: number): Promise<Word[]> {
  const filteredWords = (data.words as Word[]).filter((item) => !item.isSensitive);
  return filteredWords.sort(() => Math.random() - 0.5).slice(0, size);
}

export async function getRandomWordAction(): Promise<{ word: string; means: string[] }> {
  const filteredWords = (data.words as Word[]).filter((item) => !item.isSensitive);
  const { word, means } =
    filteredWords[Math.floor(Math.random() * filteredWords.length)];
  return { word, means };
}
