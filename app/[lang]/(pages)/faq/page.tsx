import { Metadata } from "next";
import { FAQContent } from "./components/faq-content";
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
    title: isPt ? "FAQ - Perguntas Frequentes" : "FAQ",
    description: isPt ? "Encontre respostas para as perguntas mais frequentes sobre o Dicionário angolano. Tire suas dúvidas sobre como usar, pesquisar e contribuir para o nosso dicionário de português de Angola." : "Frequently asked questions about the Angolan Dictionary.",
    url: "https://dicionarioangolano.com/faq",
  }),
  keywords: [
    "FAQ",
    "perguntas frequentes",
    "dúvidas",
    "ajuda",
    "dicionário angolano",
    "português de angola",
    "como usar",
    "pesquisar palavras",
  ],
  };
}

export default function FAQPage() {
  return (
    <>
      <FAQContent />
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-6">
        <BannerHorizontalAds />
      </div>
    </>
  );
}
