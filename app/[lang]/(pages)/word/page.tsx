import { Download } from "@/shared/ui/download";
import { RandomWord } from "@/domains/dictionary/presentation/random-word";
import { WordItem } from "@/domains/dictionary/presentation/word-item";
import { WordWithMeanItem } from "@/domains/dictionary/presentation/word-with-mean-item";
import { getWordsSearched } from "@/domains/dictionary/data-access/word.queries";
import { getRandomWordsPool, getRandomWordsListPool } from "@/domains/dictionary/data-access/word.queries";
import { pluralize } from "@/shared/helpers/pluralize";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { LanguagesIcon, SearchIcon } from "lucide-react";
import { Metadata } from "next";
import { Fragment } from "react";
import { RandomWords } from "../(home)/components/random-words";
import { WordDetails } from "./components/word-details";
import { BannerSidebarStickyAds } from "@/shared/ui/ads/banner-horizontal-ads";

interface Props {
  searchParams: Promise<{ query: string }>;
  params: Promise<{ lang: 'pt' | 'en' }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [{ query }, { lang }] = await Promise.all([
    props.searchParams,
    props.params,
  ]);

  const isPt = lang !== "en";
  const trimmedQuery = (query ?? "").trim();

  /*
   * Search-result pages are thin, and near-duplicates of each other for every
   * query. They are therefore `noindex, follow`: crawlers skip the page itself
   * but still discover and follow the word links it returns, which is where the
   * real indexed content lives.
   *
   * The previous version had no `robots` at all (so it was indexable), no
   * hreflang/languages, a canonical that dropped the locale prefix and - worse -
   * included the user's query string, and `metadataBase` pointing at a URL with
   * a path.
   */
  return getStandardMetadata({
    lang,
    title: trimmedQuery
      ? isPt
        ? `Resultados para "${trimmedQuery}"`
        : `Results for "${trimmedQuery}"`
      : isPt
        ? "Pesquisar no dicionário de português de Angola"
        : "Search the Angolan Portuguese dictionary",
    description: isPt
      ? "Pesquise milhares de palavras e expressões exclusivas do português de Angola: significados, exemplos de uso, sinónimos e pronúncia."
      : "Search thousands of words and expressions unique to Angolan Portuguese: meanings, usage examples, synonyms and pronunciation.",
    url: `https://dicionarioangolano.com/${lang}/word`,
    keywords: trimmedQuery ? [trimmedQuery] : undefined,
    noindex: true,
  });
}

export default async function WordPage({ searchParams, params }: Props) {
  const { query } = await searchParams;
  const { lang } = await params;
  const { words, synonyms, meanings, englishMeanings } = getWordsSearched({ query });
  const randomWordPool = getRandomWordsPool(30);
  const randomWordsListPool = getRandomWordsListPool(60);

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        {query && (
          <Fragment>
            <div className="grid gap-2">
              <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
                Busca por {query}
              </h1>
              <p className="font-bold md:flex md:items-center md:gap-2">
                <SearchIcon size={22} className="hidden md:inline-block" />
                {words.length === 1 ? "Foi" : "Foram"}{" "}
                {pluralize({ value: "encontrada", size: words.length })}{" "}
                {words.length}{" "}
                {pluralize({ value: "palavra", size: words.length })} na busca
                por <span className="text-gray-700">{query}</span>
              </p>
            </div>

            {words.length > 1 && (
              <div className="grid gap-4 md:grid-cols-2">
                {words.map((item, index) => (
                  <WordItem key={index + item.word} item={item} />
                ))}
              </div>
            )}

            {words.length === 1 && (
              <div className="grid gap-4 rounded-xl border border-gray-300 p-4">
                <WordDetails word={words[0]} lang={lang} />
              </div>
            )}

            {synonyms.length > 0 && (
              <div className="grid gap-2">
                <p className="flex items-center gap-2 font-bold">
                  Busca baseada nos sinónimos
                </p>

                <div
                  className={`grid gap-4 ${synonyms.length === 1 ? "" : "md:grid-cols-2"}`}
                >
                  {synonyms.map((item, index) => (
                    <WordWithMeanItem key={item.word + "-syn-" + index} item={item} />
                  ))}
                </div>
              </div>
            )}

            {meanings.length > 0 && (
              <div className="grid gap-2">
                <p className="flex items-center gap-2 font-bold">
                  Busca baseada nos significados
                </p>

                <div
                  className={`grid gap-4 ${englishMeanings.length === 1 ? "" : "md:grid-cols-2"}`}
                >
                  {meanings.map((item, index) => (
                    <WordWithMeanItem key={item.word + index} item={item} />
                  ))}
                </div>
              </div>
            )}

            {englishMeanings.length > 0 && (
              <div className="grid gap-2">
                <p className="flex items-center gap-2 font-bold">
                  <LanguagesIcon size={22} />
                  English search results
                </p>

                <div
                  className={`grid gap-4 ${englishMeanings.length === 1 ? "" : "md:grid-cols-2"}`}
                >
                  {englishMeanings.map((item, index) => (
                    <WordWithMeanItem key={item.word + index} item={item} />
                  ))}
                </div>
              </div>
            )}
          </Fragment>
        )}

        {!query && <RandomWords pool={randomWordsListPool} />}

        <Download />
      </div>

      <div className="grid gap-4 md:sticky md:top-24">
        <RandomWord pool={randomWordPool} />
        <BannerSidebarStickyAds />
      </div>
    </div>
  );
}
