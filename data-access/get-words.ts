import data from "@/assets/database/words.json";

export function getWords() {
  return { words: data.words.sort((a, b) => a.word.localeCompare(b.word)) };
}
