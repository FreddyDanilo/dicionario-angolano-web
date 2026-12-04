import { getCategories } from "@/domains/blog/data-access/category.queries";
import { getCategory } from "@/domains/blog/data-access/category.queries";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";

import { CategoryContent } from "../components/category-content";
import { RandomWordServer } from "@/domains/dictionary/presentation/random-word-server";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Props {
  params: Promise<{ id: string; lang: string }>;
}

export async function generateStaticParams() {
  const { categories } = getCategories();
  return categories.map((cat) => ({
    id: cat,
  }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id, lang } = await props.params;
  const isPt = lang !== "en";
  const { categories } = getCategories();

  const category = categories.find((item) => item === id);
  const letter = category?.toLocaleUpperCase();

  if (!category) {
    return getStandardMetadata({
      lang,
      title: isPt ? "Letra não encontrada" : "Letter not found",
      description: isPt
        ? "A letra pesquisada não foi encontrada."
        : "The requested letter was not found.",
      url: `https://dicionarioangolano.com/${lang}/category/${id}`,
      noindex: true,
    });
  }

  return getStandardMetadata({
    lang,
    title: isPt
      ? `Palavras com ${letter} - dicionário de português de Angola`
      : `Words starting with ${letter} - Angolan Portuguese dictionary`,
    description: isPt
      ? `Lista de palavras do português de Angola que começam pela letra ${letter}, com significados, exemplos de uso e pronúncia.`
      : `List of Angolan Portuguese words that start with the letter ${letter}, with meanings, usage examples and pronunciation.`,
    url: `https://dicionarioangolano.com/${lang}/category/${category}`,
    keywords: [
      category,
      `palavras com ${letter}`,
      "dicionário angolano",
      "português de angola",
    ],
  });
}

export default async function CategoryPage(props: Props) {
  const { id } = await props.params;

  const { category } = getCategory({ id });
  const { words } = getWords();

  const filteredWords = words.filter(({ word }) =>
    word.toLocaleLowerCase().startsWith(id.toLocaleLowerCase()),
  );

  return (
    <CategoryContent
      category={category || id}
      filteredWords={filteredWords}
      wordsCount={words.length}
      randomWordSlot={<RandomWordServer />}
    />
  );
}
