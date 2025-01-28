import data from "@/assets/database/words.json";

interface Props {
  size: number;
}

export function getRandomWords({ size }: Props) {
  return { words: data.words.sort(() => Math.random() - 0.5).slice(0, size) };
}
