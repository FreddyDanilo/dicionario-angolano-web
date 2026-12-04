import { getWordRelated } from "@/domains/dictionary/data-access/word-relations.queries";
import { WordRelatedContent } from "./word-related-content";

interface Props {
  word: string;
}

export function WordRelated({ word }: Props) {
  const { related, totalRelated } = getWordRelated({ word });

  if (totalRelated === 0) return null;

  return <WordRelatedContent related={related} />;
}
