import data from "@/assets/database/words.json";

interface Props {
  size: number;
}

export function getRandomWords({ size }: Props) {
  const now = new Date();
  const today = now.getDate();
  return {
    words: data.words
      .sort(() => Math.random() - 0.5)
      .slice(today, size + today),
  };
}
