import { getWordRelated } from "@/data-access/get-word-related";
import { WordRelatedContent } from "./word-related-content";

interface Props {
  word: string;
}

export function WordRelated({ word }: Props) {
  const { related, totalRelated } = getWordRelated({ word });

  if (totalRelated === 0) return null;

  return <WordRelatedContent related={related} />;
}
