"use client";

import { createContext, useState, useContext, ReactNode, useMemo } from "react";
import { MEANS, WORDS } from "@/assets/database/database";
import { Word } from "@/interfaces/word";

export interface AppContextType {
  words: Word[];
  searchWord: (value: string) => void;
  searchByWord: boolean;
  toggleSearch: () => void;
  means: { word: string; mean: string }[];
  searchValue: string;
}

export const AuthContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [searchValue, setSearchValue] = useState("");
  const [searchByWord, setSearchByWord] = useState(true);
  const [means, setMeans] = useState<{ word: string; mean: string }[]>([]);

  const toggleSearch = () => setSearchByWord((prev) => !prev);
  const normalizeString = (value: string) => value.toLowerCase().trim();
  const searchWord = (value: string) => setSearchValue(value);

  const filteredWords = useMemo(() => {
    if (!searchValue) return WORDS;

    if (!searchByWord) {
      const filteredMeans = MEANS.filter(
        ({ mean }) =>
          mean.startsWith(normalizeString(searchValue)) ||
          mean.startsWith(normalizeString(searchValue).replace("k", "c")) ||
          mean.startsWith(normalizeString(searchValue).replace("c", "k")) ||
          mean.startsWith(normalizeString(searchValue).replace("w", "u")) ||
          mean.startsWith(normalizeString(searchValue).replace("u", "w")) ||
          mean.startsWith(normalizeString(searchValue).replace("y", "i")) ||
          mean.startsWith(normalizeString(searchValue).replace("i", "y")) ||
          mean.startsWith(normalizeString(searchValue).replace("ch", "x")) ||
          mean.startsWith(normalizeString(searchValue).replace("x", "ch")) ||
          mean.startsWith(
            normalizeString(searchValue).replace("esca", "sca")
          ) ||
          mean.startsWith(
            normalizeString(searchValue).replace("sca", "esca")
          ) ||
          mean.startsWith(normalizeString(searchValue).replace("est", "xt")) ||
          mean.startsWith(normalizeString(searchValue).replace("xt", "est")) ||
          mean.startsWith(normalizeString(searchValue).replace("que", "ke")) ||
          mean.startsWith(normalizeString(searchValue).replace("ke", "que")) ||
          mean.startsWith(normalizeString(searchValue).replace("qui", "ki")) ||
          mean.startsWith(normalizeString(searchValue).replace("ki", "qui")) ||
          mean.startsWith(normalizeString(searchValue).replace("é", "e")) ||
          mean.startsWith(normalizeString(searchValue).replace("e", "é"))
      );

      setMeans(filteredMeans);
      return [];
    }

    return WORDS.filter(
      ({ word }) =>
        normalizeString(word).startsWith(normalizeString(searchValue)) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("k", "c")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("c", "k")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("w", "u")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("u", "w")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("y", "i")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("i", "y")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("ch", "x")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("x", "ch")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("esca", "sca")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("sca", "esca")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("est", "xt")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("xt", "est")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("que", "ke")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("ke", "que")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("qui", "ki")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("ki", "qui")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("é", "e")
        ) ||
        normalizeString(word).startsWith(
          normalizeString(searchValue).replace("e", "é")
        )
    );
  }, [searchValue, searchByWord]);

  return (
    <AuthContext.Provider
      value={{
        searchWord,
        words: filteredWords,
        means,
        toggleSearch,
        searchByWord,
        searchValue,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("Oops, error");
  }
  return context;
};
