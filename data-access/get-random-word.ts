import data from "@/assets/database/words.json";

export function getRandomWord() {
  const { word, means, isSensitive } =
    data.words[Math.floor(Math.random() * data.words.length)];

  return { word, means, isSensitive };
}
