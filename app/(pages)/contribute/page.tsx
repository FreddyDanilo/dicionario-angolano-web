import { Metadata } from "next";
import { ContributionContent } from "./components/contribution-content";

export const metadata: Metadata = {
  title: "Como Contribuir - Dicionário angolano",
  description:
    "Descubra como você pode ajudar a expandir o Dicionário angolano. Contribua com palavras, correções, exemplos e ajude a preservar o português de Angola.",
  openGraph: {
    url: `https://dicionarioangolano.com/contribute`,
    type: "website",
    title: "Como Contribuir - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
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
  alternates: { canonical: `https://dicionarioangolano.com/contribute` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ContributePage() {
  return <ContributionContent />;
}
