import { Metadata } from "next";
import { TermsOfServiceContent } from "./components/terms-service-content";

export const metadata: Metadata = {
  title: "Termos de Serviço - Dicionário angolano",
  description:
    "Conheça os Termos de Serviço do Dicionário angolano, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades e direitos ao utilizar nossos serviços.",
  openGraph: {
    url: `https://dicionarioangolano.com/terms-of-service`,
    type: "website",
    title: "Termos de Serviço - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "angolino",
    "termos de serviço",
    "dicionário",
    "angolano",
    "angola",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/terms-of-service` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TermsOfServicePage() {
  return <TermsOfServiceContent />;
}
