"use client";

import { useLanguage } from "@/app/context/language-context";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Categories } from "@/domains/blog/presentation/categories";
import { WordItem } from "@/domains/dictionary/presentation/word-item";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";
import { Fragment } from "react";
import { Word } from "@/domains/dictionary/domain/word";

interface WordsContentProps {
  words: Word[];
  randomWordSlot: React.ReactNode;
}

export function WordsContent({ words, randomWordSlot }: WordsContentProps) {
  const { t } = useLanguage();

  return (
    <main className="mx-auto grid w-full max-w-[1080px]">
      <h1 className="sr-only">{t("words.meta_title")}</h1>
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
          {randomWordSlot}
          <BannerSquareAds />
        </div>
      </div>

      <SchemaOrg
        type="dictionary"
        title={t("words.meta_title")}
        description={t("words.meta_description")}
        url="https://dicionarioangolano.com/words"
      />
    </main>
  );
}
