import data from "./words.json";

const MEANS: { word: string; mean: string }[] = [];

data.words.map(({ means, word }) => {
  means.map((mean) => {
    const meanArray = mean.split(",");
    meanArray.map((value) =>
      MEANS.push({ word, mean: value.toLocaleLowerCase().trim() }),
    );
  });
});

const WORDS = data.words.sort((a, b) => a.word.localeCompare(b.word));

export { MEANS, WORDS };
