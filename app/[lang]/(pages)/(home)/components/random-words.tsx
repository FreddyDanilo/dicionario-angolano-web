"use client";

import { Fragment, useEffect, useState } from "react";
import { WordItem } from "@/domains/dictionary/presentation/word-item";
import { Word } from "@/domains/dictionary/domain/word";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  pool: Word[];
}

export function RandomWords({ pool }: Props) {
  const { t } = useLanguage();

  /**
   * Initially uses the first 40 words so that SSR is consistent with hydration.
   */
  const [words, setWords] = useState<Word[]>(pool.slice(0, 40));

  /**
   * Shuffles the pool on the client after mount.
   */
  useEffect(() => {
    setWords([...pool].sort(() => Math.random() - 0.5).slice(0, 40));
  }, [pool]);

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
