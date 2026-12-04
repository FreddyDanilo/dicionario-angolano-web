import { Metadata } from "next";
import { TermsOfUseContent } from "./components/terms-use-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Termos de Uso" : "Terms of Use",
    description: isPt ? "Conheça os Termos de Uso do Dicionário angolano, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades ao utilizar nossos serviços e saiba mais sobre nossas diretrizes de uso." : "Read our terms of use.",
    url: "https://dicionarioangolano.com/terms-of-use",
  }),
  keywords: ["angolino", "termos de uso", "dicionário", "angolano", "angola"],
  };
}

export default function TermsOfUsePage() {
  return <TermsOfUseContent />;
}
