import data from "@/assets/database/words.json";
import { cache } from "react";
import { Word, WordMeaning } from "@/domains/dictionary/domain/word";
import {
  buildAngolanSearchIndex,
  searchAngolanDictionary,
  type IndexedWord,
} from "./pt-ao-search";

/*
 * PERF: this module used to import `logFailedSearch` from a "use server" file.
 * That server-action import pulled the data layer, `cookies()` and `headers()`
 * into every one of the ~18 public page bundles that read the dictionary - for
 * a call site that is commented out. The dictionary is a build-time JSON
 * snapshot and must stay free of database/runtime imports.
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

let cachedSearchIndex: IndexedWord<Word>[] | null = null;

function getSearchIndex(): IndexedWord<Word>[] {
  if (!cachedSearchIndex) {
    cachedSearchIndex = buildAngolanSearchIndex(sortedWords);
  }
  return cachedSearchIndex;
}

export const getWordsSearched = cache(({ query }: Props) => {
  if (!query || !query.trim()) {
    return { words: [], synonyms: [] as WordMeaning[], meanings: [] as WordMeaning[], englishMeanings: [] as WordMeaning[] };
  }

  const result = searchAngolanDictionary(getSearchIndex(), query);

  const toWordMeaning = (item: Word, definition: string): WordMeaning => ({
    word: item.word,
    definition,
    examples: item.examples,
    audio: item.audio,
    isSensitive: item.isSensitive,
  });

  return {
    words: result.words,
    synonyms: result.synonyms.map((s) => toWordMeaning(s.item, s.text)),
    meanings: result.means.map((m) => toWordMeaning(m.item, m.text)),
    englishMeanings: result.englishMeanings.map((e) => toWordMeaning(e.item, e.text)),
  };
});
