import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { BlogCategories } from "@/app/components/blog-categories";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Dudopost } from "@/app/components/dudopost";
import { QuizSearch } from "@/app/components/quiz-search";
import { QuizStats } from "@/app/components/quiz-stats";
import { RandomWord } from "@/app/components/random-word";
import { SchemaOrg } from "@/app/components/schema-org";
import { ScrollBlurWrapper } from "@/app/components/scroll-blur-wrapper";
import { getQuizzes } from "@/data-access/get-quizzes";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Quiz - Teste os seus conhecimentos",
  description:
    "Desafie seus conhecimentos os com nossos quizzes interativos! Responda a perguntas baseadas em expressões, palavras, cultura de Angola e muito mais.",
  openGraph: {
    url: `https://dicionarioangolano.com/quiz`,
    type: "website",
    title: "Quiz - Teste os seus conhecimentos",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "quiz",
    "dicionário de português de angola",
    "angolano",
    "linguagem",
    "expressões angolanas",
    "cultura angolana",
    "mwangolé",
    "dicionário angolano",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/quiz` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function QuizPage() {
  const { quizzes } = getQuizzes();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <ScrollBlurWrapper className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Quiz" }]} />

          <div className="grid gap-2">
            <h1 className="text-2xl font-bold text-gray-700">
              Quiz - Teste os seus conhecimentos
            </h1>
            <p className="text-md text-gray-600">
              Desafie seus conhecimentos com nossos quizzes interativos sobre o
              português angolano, cultura, história, geografia e muito mais.
            </p>
          </div>

          <QuizStats quizzes={quizzes} />

          <QuizSearch quizzes={quizzes} />
        </ScrollBlurWrapper>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <BannerSquareAds />
          <Dudopost />

          <Suspense>
            <BlogCategories />
          </Suspense>
        </div>
      </div>

      <SchemaOrg
        type="quiz"
        title="Quiz - Teste os seus conhecimentos"
        description="Desafie seus conhecimentos os com nossos quizzes interativos! Responda a perguntas baseadas em expressões, palavras, cultura de Angola e muito mais."
        url="https://dicionarioangolano.com/quiz"
        image="https://dicionarioangolano.com/banner.png"
      />
    </div>
  );
}
