import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";

import { Newsletter } from "@/domains/newsletter/presentation/newsletter";
import { RandomWord } from "@/domains/dictionary/presentation/random-word";
import { SchemaOrg } from "@/shared/ui/schema-org";
import type { Metadata } from "next";

import { AboutSection } from "./components/about-section";
import { HeroSection } from "./components/hero-section";
import { RandomWords } from "./components/random-words";
import { UsefulLinksSection } from "./components/useful-links-section";
import { getVisitorCount } from "@/domains/admin/data-access/metrics.queries";
import { getRandomWordsPool, getRandomWordsListPool } from "@/domains/dictionary/data-access/word.queries";

import { getStandardMetadata } from "@/shared/helpers/seo";

export const revalidate = 86400;

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';

  return {
    ...getStandardMetadata({
    lang,
      title: isPt
        ? "Dicionário de Português de Angola"
        : "Angolan Portuguese Dictionary",
      description: isPt
        ? "O maior dicionário online de português angolano, com milhares de palavras e expressões exclusivas de Angola. Explore significados, exemplos de uso, áudio pronúncia e artigos culturais. Ideal para estudantes, professores, pesquisadores e amantes da cultura angolana. Atualizações diárias e conteúdo verificado por especialistas."
        : "The largest online dictionary of Angolan Portuguese, with thousands of words and expressions exclusive to Angola. Explore meanings, usage examples, audio pronunciation, and cultural articles. Ideal for students, teachers, researchers, and lovers of Angolan culture. Daily updates and content verified by experts.",
      url: "https://dicionarioangolano.com",
      image: "https://dicionarioangolano.com/banner.webp",
    }),
    keywords: [
      "angolino",
      "angolano",
      "dicionário",
      "angola",
      "mwangolé",
      "dicionário angolano",
      "dicionário de português de angola",
    ]
  };
}

export default async function HomePage(props: Props) {
  const { lang } = await props.params;
  const visitorCount = await getVisitorCount();
  const isPt = lang === 'pt';

  const randomWordPool = getRandomWordsPool(30);
  const randomWordsListPool = getRandomWordsListPool(60);

  return (
    <main>
      <HeroSection totalVisitors={visitorCount} />

      <div className="mx-auto grid w-full max-w-[1080px]">
        <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <RandomWords pool={randomWordsListPool} />
          </div>

          <div className="md:top-24` grid gap-4 md:sticky">
            <RandomWord pool={randomWordPool} />
            <BannerSquareAds />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1080px]">
        <BannerHorizontalAds />
      </div>

      <Newsletter />

      <UsefulLinksSection />

      <AboutSection />

      <SchemaOrg
        type="website"
        title={isPt ? "Dicionário de Português de Angola" : "Angolan Portuguese Dictionary"}
        description={isPt
          ? "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo."
          : "Dive into the vibrant and unique expressions of Angolan Portuguese with our exclusive dictionary."}
        url="https://dicionarioangolano.com"
        image="https://dicionarioangolano.com/banner.webp"
      />
    </main>
  );
}
