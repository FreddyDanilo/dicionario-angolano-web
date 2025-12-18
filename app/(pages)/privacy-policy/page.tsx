import { Metadata } from "next";
import { PrivacyPageContent } from "./components/privacy-page-content";

export const metadata: Metadata = {
  title: "Política de Privacidade - Dicionário angolano",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: `https://dicionarioangolano.com/privacy-policy`,
    type: "website",
    title: "Política de Privacidade - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  alternates: { canonical: `https://dicionarioangolano.com/privacy-policy` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function PrivacyPolicyPage() {
  return <PrivacyPageContent />;
}
