import { Metadata } from "next";
import { ContactContent } from "./components/contact-content";

import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Contato" : "Contact",
    description: isPt ? "Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!" : "Get in touch with the Angolan Dictionary team.",
    url: "https://dicionarioangolano.com/contact",
  }),
  keywords: [
    "contato",
    "suporte",
    "dúvidas",
    "comentários",
    "angolino",
    "dicionário angolano",
  ],
  };
}

export default function ContactPage() {
  return <ContactContent />;
}
