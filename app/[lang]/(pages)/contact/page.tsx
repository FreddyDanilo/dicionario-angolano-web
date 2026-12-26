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
    title: isPt ? "Contacto" : "Contact",
    description: isPt
      ? "Fala connosco se tiveres dúvidas, sugestões de novas palavras ou correções para o Dicionário Angolano."
      : "Get in touch with the Dicionário Angolano team for questions, word suggestions, or corrections.",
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
