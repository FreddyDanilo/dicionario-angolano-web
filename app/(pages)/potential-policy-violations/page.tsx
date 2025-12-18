import { Metadata } from "next";
import { PotentialPolicyViolationsContent } from "./components/potential-policy-violations-content";

export const metadata: Metadata = {
  title: "Potenciais Violações de Política - Dicionário angolano",
  description:
    "Informações sobre possíveis violações de políticas, como reportar conteúdo inadequado e nosso processo de revisão no Dicionário angolano.",
  openGraph: {
    url: `https://dicionarioangolano.com/potential-policy-violations`,
    type: "website",
    title: "Potenciais Violações de Política - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  alternates: {
    canonical: `https://dicionarioangolano.com/potential-policy-violations`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function PotentialPolicyViolationsPage() {
  return <PotentialPolicyViolationsContent />;
}
