import data from "@/assets/database/words.json";

export function getWords() {
  return { words: data.words };
}
