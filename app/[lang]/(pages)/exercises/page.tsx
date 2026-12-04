import { Metadata } from "next";
import { ExercisesContent } from "./components/exercises-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Exercícios Práticos" : "Exercises",
    description: isPt ? "Exercícios práticos para aprender português angolano. Atividades de escrita, escuta, conversação e memorização para todos os níveis." : "Practice your Angolan Portuguese with our interactive exercises.",
    url: "https://dicionarioangolano.com/exercises",
  }),
  keywords: [
    "exercícios práticos",
    "português angolano",
    "atividades",
    "escrita",
    "escuta",
    "conversação",
    "memorização",
  ],
  };
}

export default function ExercisesPage() {
  return <ExercisesContent />;
}
