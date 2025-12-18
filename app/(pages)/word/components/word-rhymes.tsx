import { getWordRhymes } from "@/data-access/get-word-rhymes";
import { WordRhymesContent } from "./word-rhymes-content";

interface Props {
  word: string;
}

export function WordRhymes({ word }: Props) {
  const { rhymes, totalRhymes } = getWordRhymes({ word });

  if (totalRhymes === 0) return null;

  return <WordRhymesContent rhymes={rhymes} word={word} />;
}
