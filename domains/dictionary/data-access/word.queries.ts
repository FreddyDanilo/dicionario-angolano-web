import data from "@/assets/database/words.json";
import { cache } from "react";
import { Word, WordMeaning } from "@/domains/dictionary/domain/word";

/*
 * PERF: this module used to import `logFailedSearch` from a "use server" file.
 * That single import dragged Prisma (a 19.4 MB query engine), `cookies()` and
 * `headers()` into every one of the ~18 public page bundles that read the
 * dictionary — for a call site that is commented out. The dictionary is a
 * build-time JSON snapshot and must stay free of database/runtime imports.
 */

export const getWord = cache(({ word }: { word?: string | string[] }) => {
  return {
    word: data.words.find(
      (item) =>
        item.word.toLocaleLowerCase() ===
        decodeURIComponent(String(word))?.toLocaleString().toLocaleLowerCase(),
    ),
  };
});
const sortedWords = data.words.sort((a, b) =>
  a.word.localeCompare(b.word),
) as Word[];
export function getWords() {
  return {
    words: sortedWords,
  };
}
export function getTotalWords() {
  return { totalWords: data.words.length };
}

/** Word pool for the "Random Word" widget.
 * Runs on the server (Server Component), no extra network request.
 * The client picks 1 word randomly via Math.random() on each render.
 *
 * Both meaning lists travel with the word: the widget lives on `/pt` and `/en`
 * pages alike, and the client is what knows which locale is being read.
 */
export type RandomWordPoolItem = {
  word: string;
  meanings: string[];
  englishMeanings: string[];
};
export function getRandomWordsPool(size = 30): RandomWordPoolItem[] {
  const nonSensitive = (data.words as Word[]).filter((w) => !w.isSensitive);
  const shuffled = nonSensitive
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
  return shuffled
    .slice(0, size)
    .map(({ word, meanings, englishMeanings }) => ({
      word,
      meanings,
      englishMeanings: englishMeanings ?? [],
    }));
}

/** Word pool for the "Random Words" list (grid).
 * Same principle: server picks the pool, client shuffles.
 */
export function getRandomWordsListPool(size = 60): Word[] {
  const nonSensitive = (data.words as Word[]).filter((w) => !w.isSensitive);
  const shuffled = nonSensitive
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
  return shuffled.slice(0, size);
}
interface Props {
  query: string;
}
const replaceVariants = (query: string): string[] => {
  const replacements = [
    { from: "kw", to: "cu" },
    { from: "cu", to: "kw" },
    { from: "cu", to: "qu" },
    { from: "qu", to: "cu" },
    { from: "qu", to: "kw" },
    { from: "kw", to: "qu" },
    { from: "k", to: "c" },
    { from: "c", to: "k" },
    { from: "w", to: "u" },
    { from: "u", to: "w" },
    { from: "u", to: "ú" },
    { from: "ú", to: "u" },
    { from: "lu", to: "lú" },
    { from: "lú", to: "lu" },
    { from: "u", to: "o" },
    { from: "o", to: "u" },
    { from: "ó", to: "o" },
    { from: "o", to: "ó" },
    { from: "y", to: "i" },
    { from: "i", to: "y" },
    { from: "ch", to: "x" },
    { from: "x", to: "ch" },
    { from: "esca", to: "sca" },
    { from: "sca", to: "esca" },
    { from: "est", to: "xt" },
    { from: "xt", to: "est" },
    { from: "que", to: "ke" },
    { from: "ke", to: "que" },
    { from: "qui", to: "ki" },
    { from: "ki", to: "qui" },
    { from: "é", to: "e" },
    { from: "e", to: "é" },
    { from: "e", to: "i" },
    { from: "i", to: "e" },
    { from: "ché", to: "xé" },
    { from: "ché", to: "xe" },
    { from: "xé", to: "ché" },
    { from: "xé", to: "che" },
    { from: "ué", to: "wé" },
    { from: "ue", to: "wé" },
    { from: "ue", to: "we" },
    { from: "wé", to: "ué" },
    { from: "we", to: "ué" },
    { from: "we", to: "ue" },
    { from: "c", to: "ç" },
    { from: "ç", to: "c" },
    { from: "c", to: "ss" },
    { from: "ss", to: "c" },
    { from: "ç", to: "ss" },
    { from: "ss", to: "ç" },
    { from: "ss", to: "s" },
    { from: "s", to: "ss" },
  ];

  return [
    query,
    ...replacements.map(({ from, to }) => query.replace(from, to)),
  ];
};
const normalizeString = (value: string) => value.toLowerCase().trim();
let allMeanings: WordMeaning[] | null = null;
let allEnglishMeanings: WordMeaning[] | null = null;

const initializeMeanings = () => {
  if (allMeanings !== null && allEnglishMeanings !== null) return;
  
  allMeanings = [];
  allEnglishMeanings = [];
  
  data.words.map((wordData) => {
    wordData.meanings.map((mean) => {
      const meanArray = mean.split(",");

      meanArray.map((value) =>
        allMeanings!.push({
          word: wordData.word,
          definition: value.toLocaleLowerCase().trim(),
          examples: wordData.examples as any,
          audio: wordData.audio,
          isSensitive: wordData.isSensitive,
        }),
      );
    });

    wordData.englishMeanings.map((mean) => {
      const englishMeaningsArray = mean.split(",");

      englishMeaningsArray.map((value) =>
        allEnglishMeanings!.push({
          word: wordData.word,
          definition: value.toLocaleLowerCase().trim(),
          examples: wordData.examples as any,
          audio: wordData.audio,
          isSensitive: wordData.isSensitive,
        }),
      );
    });
  });
};
export const getWordsSearched = cache(({ query }: Props) => {
  if (!query) return { words: [], meanings: [], englishMeanings: [] };

  const normalizedQuery = normalizeString(query);
  const queryVariants = replaceVariants(normalizedQuery).map(normalizeString);

  const filteredWords = data.words.filter(({ word }) =>
    queryVariants.some((variant) => normalizeString(word).startsWith(variant)),
  ) as Word[];

  const filteredWordList = filteredWords.map(({ word }) =>
    normalizeString(word),
  );

  initializeMeanings();

  const filteredMeanings = allMeanings!.filter(({ definition }) =>
    queryVariants.some(
      (variant) =>
        normalizeString(definition).startsWith(variant) &&
        !filteredWordList.some(
          (word) => normalizeString(definition) === normalizeString(word),
        ),
    ),
  );

  const filteredEnglishMeanings = allEnglishMeanings!.filter(({ definition }) =>
    queryVariants.some((variant) => normalizeString(definition).startsWith(variant)),
  );

  // if (filteredWords.length === 0 && filteredMeanings.length === 0 && filteredEnglishMeanings.length === 0) {
  //   logFailedSearch(query);
  // }

  return {
    words: filteredWords,
    meanings: filteredMeanings,
    englishMeanings: filteredEnglishMeanings,
  };
});
