import { Metadata } from "next";
import { SearchContent } from "./components/search-content";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { getStandardMetadata } from "@/shared/helpers/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Busca Avançada" : "Search",
    description: isPt ? "Use nossa busca avançada para encontrar palavras e expressões específicas no Dicionário angolano. Filtre por categoria, tipo de palavra e muito mais." : "Search for words and expressions in the Angolan Dictionary.",
    url: `https://dicionarioangolano.com/${lang}/search`,
  }),
  robots: {
    index: false,
    follow: true,
  },
  keywords: [
    "busca avançada",
    "pesquisa",
    "filtros",
    "dicionário angolano",
    "português de angola",
    "encontrar palavras",
    "expressões",
  ],
  };
}

export default function AdvancedSearchPage() {
  return (
    <>
      <SearchContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
