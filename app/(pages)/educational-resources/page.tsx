import { Metadata } from "next";
import { EducationalResourcesContent } from "./components/educational-resources-content";

export const metadata: Metadata = {
  title: "Recursos Educacionais - Dicionário Angolano",
  description:
    "Explore nossos recursos educacionais para aprender sobre o português angolano. Materiais didáticos, guias de estudo e ferramentas para professores e estudantes.",
  openGraph: {
    url: `https://dicionarioangolano.com/educational-resources`,
    type: "website",
    title: "Recursos Educacionais - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "recursos educacionais",
    "materiais didáticos",
    "português angolano",
    "educação",
    "linguística",
    "cultura angolana",
    "professores",
    "estudantes",
  ],
  alternates: {
    canonical: `https://dicionarioangolano.com/educational-resources`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function EducationalResourcesPage() {
  return <EducationalResourcesContent />;
}
