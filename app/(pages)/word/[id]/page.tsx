import { RandomWord } from "@/app/components/random-word";
import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { Dudopost } from "@/app/components/dudopost";
import { getWord } from "@/data-access/get-word";
import { WordDetails } from "../components/word-details";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/urls";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { MistakeFound } from "@/app/components/mistake-found";
import { SharePage } from "@/app/components/share-page";
import { Suspense } from "react";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { Newsletter } from "@/app/components/newsletter";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) {
    return {
      title: "Palavra não encontrada - Dicionário angolano",
      description:
        "A palavra pesquisada não foi encontrada no Dicionário de Português de Angola.",
      alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}word/${id}` },
    };
  }

  return {
    title: `${word.word} - Dicionário de Português de Angola`,
    description: `A palavra ${word.word} significa: ${word.means.slice(0, 3).join(", ")}.`,
    openGraph: {
      url: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}`,
      type: "website",
      title: `${word.word} - Dicionário de Português de Angola`,
      siteName: "Dicionário angolano",
      images: [`${process.env.NEXT_PUBLIC_URL!}words/${word.word}.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${word.word} - Dicionário de Português de Angola`,
      description: `A palavra ${word.word} significa: ${word.means.slice(0, 3).join(", ")}.`,
      images: `${process.env.NEXT_PUBLIC_URL!}words/${word.word}.png`,
    },
    keywords: [
      ...word.means.map((m) =>
        `${m.toLowerCase()} em português de angola`.replace(
          ",",
          " em português de angola,",
        ),
      ),
      ...word.means.map((m) =>
        `${m.toLowerCase()} em angolano`.replace(",", " em angolano,"),
      ),
      ...word["english-meanings"].map((m) =>
        `${m.toLowerCase()} in portuguese`.replace(",", " in portuguese,"),
      ),
      ...word["english-meanings"].map((m) =>
        `${m.toLowerCase()} in angolan`.replace(",", " in angolan,"),
      ),
      ...word["english-meanings"].map((m) =>
        `meaning of ${m.toLowerCase()}`.replace(",", ", meaning of "),
      ),
      `significado da palavra ${word.word.toLowerCase()}`,
      `${word.word.toLowerCase()} significado`,
      "dicionário angolano",
      "português de angola",
      "português angolano",
      "angolino",
      "angolano",
      `o que significa ${word.word}`,
      `o que é ${word.word}`,
      `${word.word} em angolano`,
      `${word.word} significado`,
      `${word.word} significado angola`,
      `meaning of ${word.word}`,
      `meaning of ${word.word} in angola`,
      `meaning of ${word.word} in angolan`,
    ].join(", "),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}`,
    },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default async function WordPage(props: Props) {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) return redirect(ROUTES.words);

  return (
    <>
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <Breadcrumbs
            items={[
              { label: "Palavras", href: "/words" },
              {
                label: `Categoria ${word.word.charAt(0).toUpperCase()}`,
                href: `/category/${word.word.charAt(0).toLowerCase()}`,
              },
              { label: word.word },
            ]}
          />

          <WordDetails word={word} />

          <MistakeFound />

          <SharePage title={word.word} />

          <Download />

          <Suspense>
            <BlogHighlightsPosts />
          </Suspense>

          <Suspense>
            <QuizHighlights />
          </Suspense>
        </div>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <Dudopost />
        </div>
      </div>

      <SchemaOrg
        type="article"
        title={`${word.word} - Dicionário de Português de Angola`}
        description={`A palavra ${word.word} significa: ${word.means.slice(0, 3).join(", ")}.`}
        url={`https://dicionarioangolano.com/word/${word.word}`}
        image={`https://dicionarioangolano.com/words/${word.word}.png`}
      />

      <Newsletter />
    </>
  );
}
