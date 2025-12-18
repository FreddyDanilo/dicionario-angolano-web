import { Metadata } from "next";
import { DisclaimerPageContent } from "./components/disclaimer-page-content";

export const metadata: Metadata = {
  title: "Disclaimer - Dicionário Angolano",
  description:
    "Leia o disclaimer do Dicionário Angolano para entender as condições de uso, a limitação de responsabilidade e as políticas relacionadas ao conteúdo e serviços oferecidos.",
  openGraph: {
    url: `https://dicionarioangolano.com/disclaimer`,
    type: "website",
    title: "Disclaimer - Dicionário Angolano",
    description:
      "Leia o disclaimer do Dicionário Angolano para entender as condições de uso, a limitação de responsabilidade e as políticas relacionadas ao conteúdo e serviços oferecidos.",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "disclaimer",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "limitação de responsabilidade",
    "termos de uso",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/disclaimer` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function DisclaimerPage() {
  return <DisclaimerPageContent />;
}
