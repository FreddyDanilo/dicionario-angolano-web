import { BlogCategories } from "@/app/components/blog-categories";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Dudopost } from "@/app/components/dudopost";
import { Newsletter } from "@/app/components/newsletter";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { RandomWord } from "@/app/components/random-word";
import { SchemaOrg } from "@/app/components/schema-org";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AboutSection } from "./components/about-section";
import { FeaturesSection } from "./components/features-section";
import { RandomWords } from "./components/random-words";
import { UsefulLinksSection } from "./components/useful-links-section";
import { HeroSection } from "./components/hero-section";
import { MultiplexAds } from "@/app/components/ads/multiplex-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";

export const metadata: Metadata = {
  title:
    "Dicionário de Português de Angola | O Mais Completo Dicionário Online",
  description:
    "O maior dicionário online de português angolano, com mais de 1000 palavras, gírias e expressões exclusivas de Angola. Explore significados, exemplos de uso, áudio pronúncia e artigos culturais. Ideal para estudantes, professores, pesquisadores e amantes da cultura angolana. Atualizações diárias e conteúdo verificado por especialistas.",
  openGraph: {
    url: "https://dicionarioangolano.com",
    type: "website",
    title:
      "Dicionário de Português de Angola | O Mais Completo Dicionário Online",
    siteName: "Dicionário angolano",
    images: ["https://dicionarioangolano.com/banner.png"],
    description:
      "Explore o maior dicionário online de português angolano. Mais de 1000 palavras, exemplos, pronúncia e artigos culturais atualizados diariamente.",
  },
  keywords: [
    "angolino",
    "angolano",
    "dicionário",
    "angola",
    "mwangolé",
    "dicionário angolano",
    "dicionário de português de angola",
  ],
  alternates: { canonical: "https://dicionarioangolano.com" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function HomePage() {
  return (
    <div className="">
      <div className="mx-auto grid w-full max-w-[1080px]">
        <div className="flex flex-col gap-4 p-4 pb-0">
          <Breadcrumbs
            items={[{ label: "Um pouco do nosso dicionário", href: "/words" }]}
          />
        </div>

        <HeroSection />

        <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <RandomWords />

            <BannerHorizontalAds />

            <Suspense>
              <BlogHighlightsPosts />
            </Suspense>

            <QuizHighlights />
          </div>

          <div className="grid gap-4 md:sticky md:top-[96px]">
            <RandomWord />
            <BannerSquareAds />
            <Dudopost />

            <Suspense>
              <BlogCategories />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1080px] justify-center overflow-hidden p-4">
        <MultiplexAds />
      </div>

      <Newsletter />

      <FeaturesSection />

      <UsefulLinksSection />

      <AboutSection />

      <SchemaOrg
        type="website"
        title="Dicionário de Português de Angola"
        description="Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo."
        url="https://dicionarioangolano.com"
        image="https://dicionarioangolano.com/banner.png"
      />
    </div>
  );
}
