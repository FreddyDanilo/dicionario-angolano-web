import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Download } from "@/app/components/download";
import { Dudopost } from "@/app/components/dudopost";
import { MistakeFound } from "@/app/components/mistake-found";
import { Newsletter } from "@/app/components/newsletter";
import { RandomWord } from "@/app/components/random-word";
import { SchemaOrg } from "@/app/components/schema-org";
import { SharePage } from "@/app/components/share-page";
import { ROUTES } from "@/constants/urls";
import { getWord } from "@/data-access/get-word";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { WordBreadcrumbs } from "../components/word-breadcrumbs";
import { WordDetails } from "../components/word-details";
import { WordEducationalContent } from "../components/word-educational-content";
import { WordFAQ } from "../components/word-faq";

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
        "A palavra pesquisada não foi encontrada no Dicionário de Português de Angola. Explore nosso extenso vocabulário angolano.",
      alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}word/${id}` },
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const richDescription = `Descubra o significado de "${word.word}" no Dicionário de Português de Angola. ${word.means.slice(0, 2).join(", ")}. Aprenda sobre expressões culturais angolanas e enriqueça seu vocabulário com definições autênticas e contextualizadas.`;

  return {
    title: `${word.word} - Significado | Dicionário de Português de Angola`,
    description: richDescription,
    openGraph: {
      url: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}`,
      type: "article",
      title: `${word.word} - Significado | Dicionário de Português de Angola`,
      siteName: "Dicionário angolano",
      description: richDescription,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_URL!}words/${word.word}.png`,
          width: 1200,
          height: 630,
          alt: `Significado da palavra ${word.word} em português angolano`,
        },
      ],
      locale: "pt_AO",
    },
    twitter: {
      card: "summary_large_image",
      title: `${word.word} - Significado | Dicionário de Português de Angola`,
      description: richDescription,
      images: `${process.env.NEXT_PUBLIC_URL!}words/${word.word}.png`,
      creator: "@freddydanilo",
    },
    keywords: [
      `${word.word} significado`,
      `${word.word} dicionário angolano`,
      `${word.word} português angola`,
      "dicionário português angolano",
      "vocabulário angolano",
      "expressões angolanas",
      "linguagem de angola",
      "cultura angolana",
      ...word.means.slice(0, 3).map((m) => `${m.toLowerCase()} angola`),
      ...word["english-meanings"]
        .slice(0, 3)
        .map((m) => `${m.toLowerCase()} portuguese`),
      `significado ${word.word}`,
      `definição ${word.word}`,
      `${word.word} em angolano`,
      "educação linguística",
      "recursos educacionais angola",
    ].join(", "),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}`,
    },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
    publisher: "Dicionário angolano",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "n4QHlQDTt-rq85WoVIZ2pz2zW1PSHnbAHirCK_qJBss",
    },
  };
}

export default async function WordPage(props: Props) {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) return redirect(ROUTES.words);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: word.word,
    description: word.means.join(", "),
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Dicionário de Português de Angola",
      description: "Dicionário exclusivo do português angolano",
      url: "https://dicionarioangolano.com",
    },
    termCode: word.word,
    url: `https://dicionarioangolano.com/word/${word.word}`,
    image: `https://dicionarioangolano.com/words/${word.word}.png`,
    publisher: {
      "@type": "Organization",
      name: "Dicionário angolano",
      url: "https://dicionarioangolano.com",
    },
    datePublished: new Date().toISOString(),
    dateModified: new Date().toISOString(),
    author: {
      "@type": "Person",
      name: "Freddy Danilo",
      url: "https://freddydanilo.com",
    },
    inLanguage: "pt-AO",
  };

  return (
    <>
      <WordBreadcrumbs word={word} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <Breadcrumbs
            items={[
              { label: "Início", href: "/" },
              { label: "Palavras", href: "/words" },
              {
                label: `Categoria ${word.word.charAt(0).toUpperCase()}`,
                href: `/category/${word.word.charAt(0).toLowerCase()}`,
              },
              { label: word.word },
            ]}
          />

          <main>
            <WordDetails word={word} />
            <WordEducationalContent word={word} />
            <WordFAQ word={word} />
          </main>

          <aside className="grid gap-4">
            <MistakeFound />
            <SharePage title={word.word} />
            <Download />
          </aside>
        </div>

        <aside
          className="grid gap-4 md:sticky md:top-[96px]"
          aria-label="Sidebar"
        >
          <RandomWord />
          <Dudopost />
        </aside>
      </div>

      <SchemaOrg
        type="article"
        title={`${word.word} - Dicionário de Português de Angola`}
        description={`Descubra o significado de "${word.word}" no português angolano: ${word.means.slice(0, 3).join(", ")}.`}
        url={`https://dicionarioangolano.com/word/${word.word}`}
        image={`https://dicionarioangolano.com/words/${word.word}.png`}
      />

      <Newsletter />
    </>
  );
}
