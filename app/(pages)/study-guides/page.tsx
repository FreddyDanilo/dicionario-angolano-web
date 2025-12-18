import { Metadata } from "next";
import { StudyGuidesContent } from "./components/study-guides-content";

export const metadata: Metadata = {
  title: "Guias de Estudo - Dicionário Angolano",
  description:
    "Guias de estudo estruturados para aprender português angolano de forma progressiva. Desde iniciante até avançado, com exercícios práticos e dicas de memorização.",
  openGraph: {
    url: `https://dicionarioangolano.com/study-guides`,
    type: "website",
    title: "Guias de Estudo - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "guias de estudo",
    "aprender português angolano",
    "exercícios",
    "dicas de estudo",
    "plano de estudo",
    "iniciante",
    "avançado",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/study-guides` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function StudyGuidesPage() {
  return <StudyGuidesContent />;
}
