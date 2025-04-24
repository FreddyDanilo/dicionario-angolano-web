import type { Metadata } from "next";
import { RandomWord } from "@/app/components/random-word";
import { Dudopost } from "@/app/components/dudopost";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { BlogCategories } from "@/app/components/blog-categories";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Quiz - Teste os seus conhecimentos",
  description:
    "Desafie seus conhecimentos os com nossos quizzes interativos! Responda a perguntas baseadas em expressões, palavras, cultura de Angola e muito mais.",
  openGraph: {
    url: process.env.NEXT_PUBLIC_URL_NAKED,
    type: "website",
    title: "Quiz - Teste os seus conhecimentos",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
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
  alternates: { canonical: process.env.NEXT_PUBLIC_URL_NAKED! },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function QuizPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          <Suspense>
            <div className="md:row-start-1">
              <BlogHighlightsPosts />
            </div>
          </Suspense>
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
  );
}
