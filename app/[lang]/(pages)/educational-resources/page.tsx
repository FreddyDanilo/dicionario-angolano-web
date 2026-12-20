import { Metadata } from "next";
import { EducationalResourcesContent } from "./components/educational-resources-content";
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
    title: isPt ? "Recursos Educacionais" : "Educational Resources",
    description: isPt ? "Explore nossos recursos educacionais para aprender sobre o português angolano. Materiais didáticos, guias de estudo e ferramentas para professores e estudantes." : "Educational resources for students and teachers of the Angolan language.",
    url: "https://dicionarioangolano.com/educational-resources",
  }),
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
  };
}

export default function EducationalResourcesPage() {
  return (
    <>
      <EducationalResourcesContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
