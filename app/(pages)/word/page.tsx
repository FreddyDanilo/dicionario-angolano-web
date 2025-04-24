import { Download } from "@/app/components/download";
import { Dudopost } from "@/app/components/dudopost";
import { RandomWord } from "@/app/components/random-word";
import { WordItem } from "@/app/components/word-item";
import { WordWithMeanItem } from "@/app/components/word-with-mean-item";
import { getWordsSearched } from "@/data-access/get-words-searched";
import { LanguagesIcon, SearchIcon } from "lucide-react";
import { Metadata } from "next";
import { WordDetails } from "./components/word-details";
import { pluralize } from "@/helpers/pluralize";
import { Fragment, Suspense } from "react";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { RandomWords } from "../(home)/components/random-words";

interface Props {
  searchParams: Promise<{ query: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { query } = await props.searchParams;

  if (!query)
    return {
      title: "Dicionário de Português de Angola",
      description:
        "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo.",
      openGraph: {
        url: `${process.env.NEXT_PUBLIC_URL!}word`,
        type: "website",
        title: "Dicionário de Português de Angola",
        siteName: "Dicionário angolano",
        images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
      },
      keywords: query,
      metadataBase: new URL(`${process.env.NEXT_PUBLIC_URL!}word`),
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_URL!}word`,
      },
      authors: [
        { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
      ],
    };

  return {
    title: query + " - resultados da busca",
    description: `Resultados da busca ${query}`,
    openGraph: {
      url: `${process.env.NEXT_PUBLIC_URL!}word?query=${query}`,
      type: "website",
      title: query + " - resultados da busca",
      siteName: "Dicionário angolano",
      images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
    },
    keywords: query,
    metadataBase: new URL(`${process.env.NEXT_PUBLIC_URL!}word?query=${query}`),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}word?query=${query}`,
    },
    authors: [
      { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
    ],
  };
}

export default async function WordPage({ searchParams }: Props) {
  const { query } = await searchParams;
  const { words, means, english_meanings } = getWordsSearched({ query });

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        {query && (
          <Fragment>
            <div className="grid gap-2">
              <h1 className="text-xl font-bold text-gray-700">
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
              <div className="grid gap-4 rounded-md border border-gray-300 p-4">
                <WordDetails word={words[0]} />
              </div>
            )}

            {means.length > 0 && (
              <div className="grid gap-2">
                <p className="flex items-center gap-2 font-bold">
                  Busca baseada nos significados
                </p>

                <div
                  className={`grid gap-4 ${means.length === 1 ? "" : "md:grid-cols-2"}`}
                >
                  {means.map((item, index) => (
                    <WordWithMeanItem key={item.word + index} item={item} />
                  ))}
                </div>
              </div>
            )}

            {english_meanings.length > 0 && (
              <div className="grid gap-2">
                <p className="flex items-center gap-2 font-bold">
                  <LanguagesIcon size={22} />
                  English search results
                </p>

                <div
                  className={`grid gap-4 ${means.length === 1 ? "" : "md:grid-cols-2"}`}
                >
                  {english_meanings.map((item, index) => (
                    <WordWithMeanItem key={item.word + index} item={item} />
                  ))}
                </div>
              </div>
            )}
          </Fragment>
        )}

        {!query && <RandomWords />}

        <Download />

        {query && (
          <Fragment>
            <Suspense>
              <BlogHighlightsPosts />
            </Suspense>

            <Suspense>
              <QuizHighlights />
            </Suspense>
          </Fragment>
        )}
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />
        <Dudopost />
      </div>
    </div>
  );
}
