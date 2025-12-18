import { Metadata } from "next";
import { ContentPolicyContent } from "./components/content-policy-content";

export const metadata: Metadata = {
  title: "Política de Conteúdo - Dicionário Angolano",
  description:
    "Conheça nossas diretrizes e políticas de conteúdo para o Dicionário Angolano. Saiba como garantimos a qualidade e adequação do nosso conteúdo educacional.",
  openGraph: {
    url: `https://dicionarioangolano.com/content-policy`,
    type: "website",
    title: "Política de Conteúdo - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "política de conteúdo",
    "diretrizes",
    "qualidade",
    "dicionário angolano",
    "conteúdo educacional",
    "moderação",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/content-policy` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ContentPolicyPage() {
  return <ContentPolicyContent />;
}
