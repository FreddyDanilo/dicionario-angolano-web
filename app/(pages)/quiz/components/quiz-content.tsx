"use client";

import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { BlogCategories } from "@/app/components/blog-categories";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Dudopost } from "@/app/components/dudopost";
import { Posts } from "@/app/components/posts"; 
import { RandomWord } from "@/app/components/random-word";
import { QuizSearch } from "@/app/components/quiz-search";
import { useLanguage } from "@/app/context/language-context";
import { Suspense } from "react";

interface QuizContentProps {
  quizzes: any[];
}

export function QuizContent({ quizzes }: QuizContentProps) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <Breadcrumbs
          items={[
            { label: t("blog.breadcrumbs") || "Blog", href: "/blog" },
            { label: t("quiz.breadcrumbs") || "Quizzes" },
          ]}
        />

        <div className="grid gap-2">
          <h1 className="text-xl font-bold text-gray-700">{t("quiz.title")}</h1>
          <p>{t("quiz.description")}</p>
        </div>

        <div className="h-px w-full bg-gray-200" />

        {}
        <QuizSearch quizzes={quizzes} />

        <BannerSquareAds />

        <div className="grid gap-4">
          <h2 className="text-xl font-bold text-gray-700">
            {t("blog.latest_posts_title") || "Últimas postagens"}
          </h2>
          <Suspense>
            <Posts />
          </Suspense>
        </div>
      </div>

      <aside className="grid gap-4 md:sticky md:top-[96px]">
        {}
        {}
        <BlogCategories />
        <RandomWord />
        <BannerSquareAds />
        <Dudopost />
      </aside>
    </div>
  );
}
