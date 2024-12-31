import data from "@/assets/database/words.json";

export function getWord({ word }: { word?: string | string[] }) {
  return {
    word: data.words.find(
      (item) =>
        item.word.toLocaleLowerCase() ===
        decodeURIComponent(String(word))?.toLocaleString().toLocaleLowerCase(),
    ),
  };
}
