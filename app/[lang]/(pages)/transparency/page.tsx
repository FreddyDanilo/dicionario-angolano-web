import { Metadata } from "next";
import { TransparencyPageContent } from "./components/transparency-page-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Transparência" : "Transparency",
    description: isPt ? "Saiba tudo sobre como o Dicionário angolano opera, desde os nossos objetivos até as práticas que mantêm a confiança dos nossos usuários. A transparência é uma prioridade para nós." : "Transparency reports from the Angolan Dictionary.",
    url: "https://dicionarioangolano.com/transparency",
  }),
  keywords: [
    "transparência",
    "angolino",
    "angolano",
    "dicionário",
    "confiança",
    "angola",
  ],
  };
}

export default function TransparencyPage() {
  return <TransparencyPageContent />;
}
