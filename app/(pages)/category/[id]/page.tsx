import { getCategories } from "@/data-access/get-categories";
import { getCategory } from "@/data-access/get-category";
import { getWords } from "@/data-access/get-words";
import { Metadata } from "next";

import { CategoryContent } from "../components/category-content";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;
  const { categories } = getCategories();

  const category = categories.find((item) => item === id);

  if (!category) return { title: "Categoria não encontrada" };

  return {
    title: `Categoria ${category}`,
    description: `Palavras que iniciam com a letra ${category.toLocaleUpperCase()}`,
    openGraph: {
      url: `https://dicionarioangolano.com/category/${category}`,
      type: "website",
      title: `Categoria ${category}`,
      siteName: "Dicionário angolano",
      images: [`https://dicionarioangolano.com/banner.png`],
    },
    keywords: [category, "dicionário", "angolano"],
    alternates: {
      canonical: `https://dicionarioangolano.com/category/${category}`,
    },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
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
    />
  );
}
