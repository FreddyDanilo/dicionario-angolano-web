"use client";

import { RandomWord } from "@/app/components/random-word";
import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Dudopost } from "@/app/components/dudopost";
import { Categories } from "@/app/components/categories";
import { WordItem } from "@/app/components/word-item";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { Fragment } from "react";
import { useLanguage } from "@/app/context/language-context";
import { Word } from "@/interfaces/word";

interface Props {
  category: string;
  filteredWords: Word[];
  wordsCount: number;
}

export function CategoryContent({
  category,
  filteredWords,
  wordsCount,
}: Props) {
  const { t } = useLanguage();
  const categoryUpper = category?.toUpperCase();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="p-4 pb-0">
        <Breadcrumbs
          items={[
            { label: t("words.breadcrumbs"), href: "/words" },
            {
              label: `${t("category.breadcrumbs")} ${categoryUpper}`,
            },
          ]}
        />
      </div>

      <Categories current={category} />

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <div className="grid gap-2">
            <h1 className="text-xl font-bold text-gray-700">
              {}
              {t("category.title").replace("{category}", categoryUpper)}
            </h1>
            <p className="font-bold">
              {filteredWords.length}{" "}
              {filteredWords.length === 1
                ? t("search.results.word_singular") || "palavra encontrada"
                : t("search.results.word_plural") ||
                  "palavras encontradas"}{" "}
              {filteredWords.length === 1 ? "que inicia" : "que iniciam"} com{" "}
              <span className="text-gray-700">{categoryUpper}</span>
            </p>
          </div>

          <div className="flex flex-col gap-4 md:min-h-[70vh]">
            {filteredWords.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredWords.map((item, index) => (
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
            ) : (
              <div className="py-8 text-center text-gray-500">
                {t("category.no_words")}
              </div>
            )}

            <Download />

            <BannerHorizontalAds />
          </div>
        </div>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <BannerSquareAds />
          <Dudopost />
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("category.meta_title").replace("{category}", categoryUpper)}
        description={t("category.meta_description").replace(
          "{category}",
          categoryUpper,
        )}
        url={`https://dicionarioangolano.com/category/${category}`}
      />
    </div>
  );
}
