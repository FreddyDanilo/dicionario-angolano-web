"use client";

import { useEffect, useState } from "react";
import data from "@/assets/database/words.json";
import { WordItem } from "@/app/components/word-item";
import { Word } from "@/interfaces/word";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";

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
    setWords(getRandomWords({ size: 40 }));
  }, []);

  return (
    <section aria-label="Palavras aleatórias do dicionário">
      <h2 className="sr-only">Palavras Aleatórias</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {words.map((item, index) => (
          <>
            {index === 0 && (
              <BannerHorizontalAds
                className="md:col-span-2"
                key={item.word + index + +"banner"}
              />
            )}

            <WordItem item={item} key={index + item.word} />

            {(index + 1) % 20 === 0 && (
              <BannerHorizontalAds
                className="md:col-span-2"
                key={index + item.word + "banner"}
              />
            )}
          </>
        ))}
      </div>
    </section>
  );
}
