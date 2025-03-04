import data from "@/assets/database/words.json";
import { shuffleArray } from "@/helpers/shuffle-array";

interface Props {
  word: string;
}

export function getWordRhymes({ word }: Props) {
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
}
