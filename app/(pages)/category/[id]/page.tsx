import { RandomWord } from "@/components/random-word";
import { Download } from "@/components/download";
import { Metadata } from "next";
import { Dudopost } from "@/components/dudopost";
import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { Categories } from "@/components/categories";
import { WordItem } from "@/components/word-item";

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
      url: `https://angolino.freddydanilo.com/category/${category}`,
      type: "website",
      title: `Categoria ${category}`,
      siteName: "Angolino",
      images: [`https://angolino.freddydanilo.com/banner.png`],
    },
    keywords: [category, "dicionário", "angolano"],
    metadataBase: new URL(
      `https://angolino.freddydanilo.com/category/${category}`,
    ),
    alternates: { canonical: "/" },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default async function CategoryPage(props: Props) {
  const { id } = await props.params;

  const { categories } = getCategories();
  const { words } = getWords();

  const filteredWords = words.filter(({ word }) =>
    word.toLocaleLowerCase().startsWith(id.toLocaleLowerCase()),
  );

  const category = categories.find((item) => item === id);

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <Categories current={category} />

      <div className="grid grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          {category && (
            <h1 className="flex items-center justify-between gap-2 rounded-md border border-gray-300 p-4 font-bold text-gray-700">
              Categoria {category.toLocaleUpperCase()}
            </h1>
          )}

          <div className="flex flex-col gap-4 md:min-h-[70vh]">
            {words.length > 1 && (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredWords.map((item, index) => (
                  <WordItem item={item} key={index + item.word} />
                ))}
              </div>
            )}

            <Download />
          </div>
        </div>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <Dudopost />
        </div>
      </div>
    </div>
  );
}
