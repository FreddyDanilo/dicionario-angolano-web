import { Metadata } from "next";
import { LanguageHistoryContent } from "./components/language-history-content";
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
    title: isPt ? "História da Língua Portuguesa em Angola" : "Language History",
    description: isPt ? "Conheça a rica história da evolução da língua portuguesa em Angola e sua influência cultural única. Descubra como a língua portuguesa se desenvolveu no contexto angolano." : "Learn about the history and evolution of the Angolan Portuguese language.",
    url: "https://dicionarioangolano.com/language-history",
  }),
  keywords: [
    "história língua portuguesa",
    "português angola",
    "kimbundu",
    "umbundu",
    "evolução linguística",
  ],
  };
}

export default function LanguageHistoryPage() {
  return (
    <>
      <LanguageHistoryContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
