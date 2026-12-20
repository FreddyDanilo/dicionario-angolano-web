import { Metadata } from "next";
import { TeacherResourcesContent } from "./components/teacher-resources-content";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Recursos para Professores" : "Teacher Resources",
    description: isPt ? "Recursos educacionais especializados para professores. Planos de aula, atividades práticas e material didático para ensinar português angolano." : "Resources for teachers to use the Angolan Dictionary in the classroom.",
    url: "https://dicionarioangolano.com/teacher-resources",
  }),
  keywords: [
    "recursos para professores",
    "planos de aula",
    "material didático",
    "português angolano",
    "educação",
    "atividades",
    "ensino",
  ],
  };
}

export default function TeacherResourcesPage() {
  return (
    <>
      <TeacherResourcesContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
