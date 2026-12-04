import { Metadata } from "next";
import { ContributionContent } from "./components/contribution-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Como Contribuir" : "Contribute",
    description: isPt ? "Descubra como você pode ajudar a expandir o Dicionário angolano. Contribua com palavras, correções, exemplos e ajude a preservar o português de Angola." : "Contribute to the Angolan Dictionary by adding new words and meanings.",
    url: "https://dicionarioangolano.com/contribute",
  }),
  keywords: [
    "contribuir",
    "ajudar",
    "colaborar",
    "dicionário angolano",
    "português de angola",
    "sugestões",
    "palavras",
    "correções",
    "comunidade",
  ],
  };
}

export default function ContributePage() {
  return <ContributionContent />;
}
