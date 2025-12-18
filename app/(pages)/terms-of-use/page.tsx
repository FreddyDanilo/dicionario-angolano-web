import { Metadata } from "next";
import { TermsOfUseContent } from "./components/terms-use-content";

export const metadata: Metadata = {
  title: "Termos de Uso - Dicionário angolano",
  description:
    "Conheça os Termos de Uso do Dicionário angolano, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades ao utilizar nossos serviços e saiba mais sobre nossas diretrizes de uso.",
  openGraph: {
    url: `https://dicionarioangolano.com/terms-of-use`,
    type: "website",
    title: "Termos de Uso - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["angolino", "termos de uso", "dicionário", "angolano", "angola"],
  alternates: { canonical: `https://dicionarioangolano.com/terms-of-use` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TermsOfUsePage() {
  return <TermsOfUseContent />;
}
