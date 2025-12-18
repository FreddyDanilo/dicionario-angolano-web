import { Metadata } from "next";
import { ExercisesContent } from "./components/exercises-content";

export const metadata: Metadata = {
  title: "Exercícios Práticos - Dicionário Angolano",
  description:
    "Exercícios práticos para aprender português angolano. Atividades de escrita, escuta, conversação e memorização para todos os níveis.",
  openGraph: {
    url: `https://dicionarioangolano.com/exercises`,
    type: "website",
    title: "Exercícios Práticos - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "exercícios práticos",
    "português angolano",
    "atividades",
    "escrita",
    "escuta",
    "conversação",
    "memorização",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/exercises` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ExercisesPage() {
  return <ExercisesContent />;
}
