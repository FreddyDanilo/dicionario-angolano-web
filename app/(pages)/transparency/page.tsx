import { Metadata } from "next";
import { TransparencyPageContent } from "./components/transparency-page-content";

export const metadata: Metadata = {
  title: "Transparência - Dicionário angolano",
  description:
    "Saiba tudo sobre como o Dicionário angolano opera, desde os nossos objetivos até as práticas que mantêm a confiança dos nossos usuários. A transparência é uma prioridade para nós.",
  openGraph: {
    url: `https://dicionarioangolano.com/transparency`,
    type: "website",
    title: "Transparência - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "transparência",
    "angolino",
    "angolano",
    "dicionário",
    "confiança",
    "angola",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/transparency` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TransparencyPage() {
  return <TransparencyPageContent />;
}
