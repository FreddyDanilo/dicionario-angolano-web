import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Download } from "@/app/components/download";
import { Dudopost } from "@/app/components/dudopost";
import { MistakeFound } from "@/app/components/mistake-found";
import { RandomWord } from "@/app/components/random-word";
import { SchemaOrg } from "@/app/components/schema-org";
import { ROUTES } from "@/constants/urls";
import { getQuiz } from "@/data-access/get-quiz";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { QuizGame } from "./components/quiz-game";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { quiz } = getQuiz({ slug });

  if (!quiz) {
    return {
      title: "Quiz não encontrado - Dicionário angolano",
      description:
        "O quiz que você está a procurar não foi encontrado no nosso site.",
      alternates: { canonical: `https://dicionarioangolano.com/quiz/${slug}` },
    };
  }

  const smallCoverUrl = quiz.coverUrl.replace("/uploads/", "/uploads/small.");

  return {
    title: `${quiz.title} - Quiz`,
    description: quiz.description,
    openGraph: {
      url: `https://dicionarioangolano.com/quiz/${slug}`,
      type: "website",
      title: `${quiz.title} - Quiz`,
      siteName: "Dicionário angolano",
      images: [`https://dicionarioangolano.com${smallCoverUrl}`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${quiz.title} - Quiz`,
      description: quiz.description,
      images: `https://dicionarioangolano.com${smallCoverUrl}`,
    },
    keywords: quiz.description,
    alternates: {
      canonical: `https://dicionarioangolano.com/quiz/${quiz.slug}`,
    },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default async function QuizPage({ params }: Props) {
  const { slug } = await params;
  const { quiz } = getQuiz({ slug });

  if (!quiz) return redirect(ROUTES.quiz);

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <Breadcrumbs
          items={[{ label: "Quiz", href: "/quiz" }, { label: quiz.title }]}
        />

        <QuizGame quiz={quiz} />

        <BannerHorizontalAds />
        <MistakeFound />

        <Download />

        {/* <Donate /> */}
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />
        <BannerSquareAds />
        <Dudopost />
      </div>

      <SchemaOrg
        type="quiz"
        title={`${quiz.title} - Quiz`}
        description={quiz.description}
        url={`https://dicionarioangolano.com/quiz/${quiz.slug}`}
        image={`https://dicionarioangolano.com${quiz.coverUrl.replace("/uploads/", "/uploads/small.")}`}
      />
    </div>
  );
}
