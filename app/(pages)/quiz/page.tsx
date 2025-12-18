import { getQuizzes } from "@/data-access/get-quizzes";
import type { Metadata } from "next";
import { QuizContent } from "./components/quiz-content";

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

  return <QuizContent quizzes={quizzes} />;
}
