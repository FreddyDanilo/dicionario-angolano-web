import data from "@/assets/database/words.json";
import { Word } from "@/interfaces/word";

interface Props {
  query: string;
}

const replaceVariants = (query: string): string[] => {
  const replacements = [
    { from: "k", to: "c" },
    { from: "c", to: "k" },
    { from: "w", to: "u" },
    { from: "u", to: "w" },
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
    { from: "ué", to: "wé" },
    { from: "ue", to: "wé" },
    { from: "ue", to: "we" },
    { from: "wé", to: "ué" },
    { from: "we", to: "ué" },
    { from: "we", to: "ue" },
  ];

  return [
    query,
    ...replacements.map(({ from, to }) => query.replace(from, to)),
  ];
};

const normalizeString = (value: string) => value.toLowerCase().trim();

export function getWordsSearched({ query }: Props): { words: Word[] } {
  const normalizedQuery = normalizeString(query);
  const queryVariants = replaceVariants(normalizedQuery).map(normalizeString);

  return {
    words: data.words.filter(({ word }) =>
      queryVariants.some((variant) =>
        normalizeString(word).startsWith(variant),
      ),
    ),
  };
}
