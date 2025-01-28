interface Props {
  size: number;
}

export async function getRandomWords({ size }: Props) {
  const data = await import("@/assets/database/words.json");
  return { words: data.words.sort(() => Math.random() - 0.5).slice(0, size) };
}
