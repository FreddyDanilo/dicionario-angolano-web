import data from "@/assets/database/words.json";

interface Props {
  size: number;
}

export function getRandomWords({ size }: Props) {
  const now = new Date();
  const today = now.getDate();
  const isMinuteEven = now.getMinutes() % 2 === 0;
  const allWords = isMinuteEven ? data.words : data.words.reverse();

  return {
    words: allWords.sort(() => Math.random() - 0.5).slice(today, size + today),
  };
}
