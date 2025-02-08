import data from "@/assets/database/words.json";
import { ROUTES } from "@/constants/urls";
import { Mean } from "@/interfaces/word";
import { redirect } from "next/navigation";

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

const allMeans: Mean[] = [];

data.words.map(({ means, word, examples, isSensitive, audio }) => {
  means.map((mean) => {
    const meanArray = mean.split(",");
    meanArray.map((value) =>
      allMeans.push({
        word,
        mean: value.toLocaleLowerCase().trim(),
        examples,
        audio,
        isSensitive,
      }),
    );
  });
});

export function getWordsSearched({ query }: Props) {
  if (!query) return redirect(ROUTES.words);

  const normalizedQuery = normalizeString(query);
  const queryVariants = replaceVariants(normalizedQuery).map(normalizeString);

  return {
    words: data.words.filter(({ word }) =>
      queryVariants.some((variant) =>
        normalizeString(word).startsWith(variant),
      ),
    ),
    means: allMeans.filter(({ mean }) =>
      queryVariants.some((variant) =>
        normalizeString(mean).startsWith(variant),
      ),
    ),
  };
}
