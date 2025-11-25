import { RandomWord } from "@/app/components/random-word";
import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { Dudopost } from "@/app/components/dudopost";
import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { Categories } from "@/app/components/categories";
import { WordItem } from "@/app/components/word-item";
import { getCategory } from "@/data-access/get-category";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { ScrollBlurWrapper } from "@/app/components/scroll-blur-wrapper";
import { Fragment } from "react";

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
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="p-4 pb-0">
        <Breadcrumbs
          items={[
            { label: "Palavras", href: "/words" },
            { label: `Categoria ${category?.toUpperCase()}` },
          ]}
        />
      </div>

      <Categories current={category} />

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <div className="grid gap-2">
            <h1 className="text-xl font-bold text-gray-700">
              Categoria {category?.toUpperCase()}
            </h1>
            <p className="font-bold">
              {filteredWords.length}{" "}
              {filteredWords.length === 1
                ? "palavra encontrada"
                : "palavras encontradas"}{" "}
              que {filteredWords.length === 1 ? "inicia" : "iniciam"} com{" "}
              <span className="text-gray-700">{category?.toUpperCase()}</span>
            </p>
          </div>

          <ScrollBlurWrapper  className="flex flex-col gap-4 md:min-h-[70vh]">
            {words.length > 1 && (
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
            )}

            <Download />

            <BannerHorizontalAds />
          </ScrollBlurWrapper>
        </div>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <BannerSquareAds />
          <Dudopost />
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={`Categoria ${category?.toUpperCase()} - Dicionário angolano`}
        description={`Palavras que iniciam com a letra ${category?.toUpperCase()} no Dicionário angolano`}
        url={`https://dicionarioangolano.com/category/${category}`}
      />
    </div>
  );
}
