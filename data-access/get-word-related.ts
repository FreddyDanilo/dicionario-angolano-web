import data from "@/assets/database/words.json";

interface Props {
  word: string;
}

export function getWordRelated({ word }: Props) {
  if (word.length < 2) return { related: [], totalRelated: 0 };

  const firstFour = word.slice(0, 4).toLowerCase();
  const firstThree = word.slice(0, 3).toLowerCase();
  const firstTwo = word.slice(0, 2).toLowerCase();

  const matchByPrefix = (prefix: string) =>
    data.words.filter(
      (item) =>
        item.word.toLowerCase().startsWith(prefix) &&
        item.word.toLowerCase() !== word.toLowerCase() &&
        item.word.length < 18 &&
        !item.isSensitive,
    );

  let relatedWords = matchByPrefix(firstFour);

  if (relatedWords.length < 8) {
    const extraThree = matchByPrefix(firstThree).filter(
      (item) => !relatedWords.some((w) => w.word === item.word),
    );
    relatedWords = [...relatedWords, ...extraThree];
  }

  if (relatedWords.length < 8) {
    const extraTwo = matchByPrefix(firstTwo).filter(
      (item) => !relatedWords.some((w) => w.word === item.word),
    );
    relatedWords = [...relatedWords, ...extraTwo];
  }

  const finalWords = relatedWords.map((item) => item.word).slice(0, 8);

  return { related: finalWords, totalRelated: finalWords.length };
}
