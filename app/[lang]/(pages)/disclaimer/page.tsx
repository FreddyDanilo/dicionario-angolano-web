import { Metadata } from "next";
import { DisclaimerPageContent } from "./components/disclaimer-page-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Disclaimer" : "Disclaimer",
    description: isPt ? "Leia o disclaimer do Dicionário Angolano para entender as condições de uso, a limitação de responsabilidade e as políticas relacionadas ao conteúdo e serviços oferecidos." : "Read our disclaimer.",
    url: "https://dicionarioangolano.com/disclaimer",
  }),
  keywords: [
    "disclaimer",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "limitação de responsabilidade",
    "termos de uso",
  ],
  };
}

export default function DisclaimerPage() {
  return <DisclaimerPageContent />;
}
