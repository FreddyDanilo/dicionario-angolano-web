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

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: "https://dicionarioangolano.com",
    type: "website",
    title: "Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: ["https://dicionarioangolano.com/banner.png"],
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

        <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <RandomWords />

            <Suspense>
              <BlogHighlightsPosts />
            </Suspense>

            <QuizHighlights />
          </div>

          <div className="grid gap-4 md:sticky md:top-[96px]">
            <RandomWord />

            <Dudopost />

            <Suspense>
              <BlogCategories />
            </Suspense>
          </div>
        </div>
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
