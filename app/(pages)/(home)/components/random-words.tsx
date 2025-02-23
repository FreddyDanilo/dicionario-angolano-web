"use client";

import { useEffect, useState } from "react";
import data from "@/assets/database/words.json";
import { WordItem } from "@/app/components/word-item";
import { Word } from "@/interfaces/word";

interface Props {
  size: number;
}

function getRandomWords({ size }: Props) {
  const filteredWords = data.words.filter((item) => !item.isSensitive);
  return filteredWords.sort(() => Math.random() - 0.5).slice(0, size);
}

export function RandomWords() {
  const [words, setWords] = useState<Word[]>([]);

  useEffect(() => {
    setWords(getRandomWords({ size: 24 }));
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {words.map((item, index) => (
        <WordItem item={item} key={index + item.word} />
      ))}
    </div>
  );
}
