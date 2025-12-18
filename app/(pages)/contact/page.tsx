import { Metadata } from "next";
import { ContactContent } from "./components/contact-content";

export const metadata: Metadata = {
  title: "Contato - Dicionário angolano",
  description:
    "Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
  openGraph: {
    url: `https://dicionarioangolano.com/contact`,
    type: "website",
    title: "Contato - Dicionário angolano",
    description:
      "Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "contato",
    "suporte",
    "dúvidas",
    "comentários",
    "angolino",
    "dicionário angolano",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/contact` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ContactPage() {
  return <ContactContent />;
}
