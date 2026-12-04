import { getWordRhymes } from "@/domains/dictionary/data-access/word-relations.queries";
import { WordRhymesContent } from "./word-rhymes-content";

interface Props {
  word: string;
}

export function WordRhymes({ word }: Props) {
  const { rhymes, totalRhymes } = getWordRhymes({ word });

  if (totalRhymes === 0) return null;

  return <WordRhymesContent rhymes={rhymes} word={word} />;
}
