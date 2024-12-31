import data from "@/assets/database/words.json";

export function getTotalWords() {
  return { totalWords: data.words.length };
}
