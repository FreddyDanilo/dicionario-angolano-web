import words from "./words.json";

const MEANS: { word: string; mean: string }[] = [];

words.words.map(({ means, word }) => {
  means.map((mean) => {
    const meanArray = mean.split(",");
    meanArray.map((value) =>
      MEANS.push({ word, mean: value.toLocaleLowerCase().trim() })
    );
  });
});

const WORDS = words.words.sort((a, b) => a.word.localeCompare(b.word));

export { MEANS, WORDS };
