import { Metadata } from "next";
import { StudyGuidesContent } from "./components/study-guides-content";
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
    title: isPt ? "Guias de Estudo" : "Study Guides",
    description: isPt ? "Guias de estudo estruturados para aprender português angolano de forma progressiva. Desde iniciante até avançado, com exercícios práticos e dicas de memorização." : "Study guides to help you learn Angolan Portuguese.",
    url: "https://dicionarioangolano.com/study-guides",
  }),
  keywords: [
    "guias de estudo",
    "aprender português angolano",
    "exercícios",
    "dicas de estudo",
    "plano de estudo",
    "iniciante",
    "avançado",
  ],
  };
}

export default function StudyGuidesPage() {
  return (
    <>
      <StudyGuidesContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
