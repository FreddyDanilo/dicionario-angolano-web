"use client";

import { useLanguage } from "@/app/context/language-context";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Categories } from "@/app/components/categories";
import { Dudopost } from "@/app/components/dudopost";
import { WordItem } from "@/app/components/word-item";
import { SchemaOrg } from "@/app/components/schema-org";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { RandomWord } from "@/app/components/random-word";
import { Fragment } from "react";
import { Word } from "@/interfaces/word";

interface WordsContentProps {
  words: Word[];
}

export function WordsContent({ words }: WordsContentProps) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4 pb-0">
        <Breadcrumbs items={[{ label: t("words.breadcrumbs") }]} />
      </div>

      <Categories />

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          {words.map((item, index) => (
            <Fragment key={"fragment" + index}>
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

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <BannerSquareAds />
          <Dudopost />
        </div>
      </div>

      <SchemaOrg
        type="dictionary"
        title={t("words.meta_title")}
        description={t("words.meta_description")}
        url="https://dicionarioangolano.com/words"
      />
    </div>
  );
}
