"use client";

import { Fragment, useEffect, useState } from "react";
import { getRandomWordsAction } from "@/app/actions/dictionary";
import { WordItem } from "@/app/components/word-item";
import { Word } from "@/interfaces/word";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { useLanguage } from "@/app/context/language-context";

export function RandomWords() {
  const [words, setWords] = useState<Word[]>([]);
  const { t } = useLanguage();

  useEffect(() => {
    getRandomWordsAction(40).then(setWords);
  }, []);

  return (
    <section aria-label={t("home.random_words.title")}>
      <h2 className="sr-only">{t("home.random_words.title")}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {words.map((item, index) => (
          <Fragment key={"fragment" + index + item.word}>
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
          </Fragment>
        ))}
      </div>
    </section>
  );
}
