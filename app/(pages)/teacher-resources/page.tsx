import { Metadata } from "next";
import { TeacherResourcesContent } from "./components/teacher-resources-content";

export const metadata: Metadata = {
  title: "Recursos para Professores - Dicionário Angolano",
  description:
    "Recursos educacionais especializados para professores. Planos de aula, atividades práticas e material didático para ensinar português angolano.",
  openGraph: {
    url: `https://dicionarioangolano.com/teacher-resources`,
    type: "website",
    title: "Recursos para Professores - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "recursos para professores",
    "planos de aula",
    "material didático",
    "português angolano",
    "educação",
    "atividades",
    "ensino",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/teacher-resources` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TeacherResourcesPage() {
  return <TeacherResourcesContent />;
}
