import data from "@/assets/database/words.json";
import { Word } from "@/interfaces/word";

export function getWords() {
  return {
    words: data.words.sort((a, b) => a.word.localeCompare(b.word)) as Word[],
  };
}
