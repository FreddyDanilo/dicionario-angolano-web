import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { Dudopost } from "@/app/components/dudopost";
import { RandomWord } from "@/app/components/random-word";
import { MistakeFound } from "@/app/components/mistake-found";
import { Donate } from "@/app/components/donate";
import { QuizGame } from "./components/quiz-game";
import { ROUTES } from "@/constants/urls";
import { redirect } from "next/navigation";
import { getQuiz } from "@/data-access/get-quiz";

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
      alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}quiz/${slug}` },
    };
  }

  const smallCoverUrl = quiz.coverUrl.replace("/uploads/", "/uploads/small.");

  return {
    title: `${quiz.title} - Quiz`,
    description: quiz.description,
    openGraph: {
      url: `${process.env.NEXT_PUBLIC_URL!}quiz/${slug}`,
      type: "website",
      title: `${quiz.title} - Quiz`,
      siteName: "Dicionário angolano",
      images: [`${process.env.NEXT_PUBLIC_URL_NAKED!}${smallCoverUrl}`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${quiz.title} - Quiz`,
      description: quiz.description,
      images: `${process.env.NEXT_PUBLIC_URL_NAKED!}${smallCoverUrl}`,
    },
    keywords: quiz.description,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}quiz/${quiz.slug}`,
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

        <MistakeFound />

        <Download />

        <Donate />
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />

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
