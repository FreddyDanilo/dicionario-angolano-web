import data from "@/assets/database/words.json";
import { shuffleArray } from "@/shared/helpers/shuffle-array";
import { cache } from "react";

interface Props {
  word: string;
}
export const getWordRhymes = cache(({ word }: Props) => {
  if (word.length > 18) return { rhymes: [], totalRhymes: 0 };

  const lastThreeChars = word.slice(-3);
  const lastTwoChars = word.slice(-2);

  const rhymingWordsThree = data.words.filter(
    (item) =>
      item.word.endsWith(lastThreeChars) &&
      item.word !== word &&
      item.word.length < 18 &&
      !item.isSensitive,
  );

  let rhymingWordsTwo: typeof rhymingWordsThree = [];

  if (rhymingWordsThree.length < 8) {
    rhymingWordsTwo = data.words.filter(
      (item) =>
        item.word.endsWith(lastTwoChars) &&
        item.word !== word &&
        item.word.length < 18 &&
        !item.isSensitive &&
        !rhymingWordsThree.some((w) => w.word === item.word),
    );
  }

  const shuffledThree = shuffleArray(
    rhymingWordsThree.map((item) => item.word),
  );

  const shuffledTwo = shuffleArray(rhymingWordsTwo.map((item) => item.word));

  const finalRhymes = [...shuffledThree, ...shuffledTwo].slice(0, 8);

  return { rhymes: finalRhymes, totalRhymes: finalRhymes.length };
});
interface Props {
  word: string;
}
export const getWordRelated = cache(({ word }: Props) => {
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
});
