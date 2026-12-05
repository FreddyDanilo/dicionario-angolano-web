import data from "@/assets/database/words.json";
import { cache } from "react";
import { Word, WordMeaning } from "@/domains/dictionary/domain/word";

/*
 * PERF: this module used to import `logFailedSearch` from a "use server" file.
 * That single import dragged Prisma (a 19.4 MB query engine), `cookies()` and
 * `headers()` into every one of the ~18 public page bundles that read the
 * dictionary - for a call site that is commented out. The dictionary is a
 * build-time JSON snapshot and must stay free of database/runtime imports.
 */

const allWords = data.words as Word[];

const wordsByLowercase = new Map<string, Word>();
for (const item of allWords) {
  wordsByLowercase.set(item.word.toLocaleLowerCase(), item);
}

const sortedWords = [...allWords].sort((a, b) =>
  a.word.localeCompare(b.word),
);

const nonSensitiveWords = sortedWords.filter((w) => !w.isSensitive);

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export const getWord = cache(({ word }: { word?: string | string[] }) => {
  if (word === undefined) return { word: undefined };
  const key = safeDecode(String(word)).toLocaleLowerCase();
  return {
    word: wordsByLowercase.get(key),
  };
});

export function getWords() {
  return {
    words: sortedWords,
  };
}
export function getTotalWords() {
  return { totalWords: allWords.length };
}

/**
 * Deterministic evenly-spaced sample across the non-sensitive dictionary.
 *
 * WHY DETERMINISTIC AT BUILD TIME:
 * Using `Math.random()` inside SSG pages mutates the SHA-256 hash of every
 * generated `.html` and `.rsc` file on every build, defeating Vercel's
 * content-addressed output deduplication and forcing full re-uploads.
 * The client components (`RandomWord`, `RandomWords`) still randomize on
 * mount in `useEffect`, so user experience is unchanged.
 */
function sampleDeterministically<T>(items: T[], size: number): T[] {
  if (size <= 0 || items.length === 0) return [];
  if (items.length <= size) return items.slice();

  const result: T[] = [];
  const step = items.length / size;
  for (let i = 0; i < size; i++) {
    result.push(items[Math.floor(i * step)]);
  }
  return result;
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

const defaultRandomWordPool: RandomWordPoolItem[] = sampleDeterministically(
  nonSensitiveWords,
  30,
).map(({ word, meanings, englishMeanings }) => ({
  word,
  meanings,
  englishMeanings: englishMeanings ?? [],
}));

export function getRandomWordsPool(size = 30): RandomWordPoolItem[] {
  if (size === 30) return defaultRandomWordPool;
  return sampleDeterministically(nonSensitiveWords, size).map(
    ({ word, meanings, englishMeanings }) => ({
      word,
      meanings,
      englishMeanings: englishMeanings ?? [],
    }),
  );
}

const defaultRandomWordsListPool: Word[] = sampleDeterministically(
  nonSensitiveWords,
  60,
);

/** Word pool for the "Random Words" list (grid).
 * Same principle: server picks a deterministic pool, client shuffles on mount.
 */
export function getRandomWordsListPool(size = 60): Word[] {
  if (size === 60) return defaultRandomWordsListPool;
  return sampleDeterministically(nonSensitiveWords, size);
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
