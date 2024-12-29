import { words } from "@/assets/database/words.json";

export const getWord = ({ word }: { word?: string | string[] }) => {
  return {
    word: words.find(
      (item) =>
        item.word.toLocaleLowerCase() ===
        decodeURIComponent(String(word))?.toLocaleString().toLocaleLowerCase(),
    ),
  };
};
