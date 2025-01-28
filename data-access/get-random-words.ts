import { Word } from "@/interfaces/word";
import fs from "fs";
import path from "path";

interface Props {
  size: number;
}

export function getRandomWords({ size }: Props) {
  const filePath = path.join(process.cwd(), "assets/database/words.json");
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  return {
    words: data.words.sort(() => Math.random() - 0.5).slice(0, size) as Word[],
  };
}
