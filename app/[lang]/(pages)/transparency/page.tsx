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
    description: isPt
      ? "Saiba como o Dicionário Angolano funciona, como o projeto é mantido e quais os nossos compromissos com a qualidade e a privacidade dos utilizadores."
      : "Learn how the Angolan Dictionary operates, how it is funded, and our commitments to quality and user privacy.",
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
