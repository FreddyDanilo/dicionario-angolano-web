import { Metadata } from "next";
import { FAQContent } from "./components/faq-content";

export const metadata: Metadata = {
  title: "FAQ - Perguntas Frequentes - Dicionário angolano",
  description:
    "Encontre respostas para as perguntas mais frequentes sobre o Dicionário angolano. Tire suas dúvidas sobre como usar, pesquisar e contribuir para o nosso dicionário de português de Angola.",
  openGraph: {
    url: `https://dicionarioangolano.com/faq`,
    type: "website",
    title: "FAQ - Perguntas Frequentes - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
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
  alternates: { canonical: `https://dicionarioangolano.com/faq` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function FAQPage() {
  return <FAQContent />;
}
