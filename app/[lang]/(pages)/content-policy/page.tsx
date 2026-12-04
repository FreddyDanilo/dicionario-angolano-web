import { Metadata } from "next";
import { ContentPolicyContent } from "./components/content-policy-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Política de Conteúdo" : "Content Policy",
    description: isPt ? "Conheça nossas diretrizes e políticas de conteúdo para o Dicionário Angolano. Saiba como garantimos a qualidade e adequação do nosso conteúdo educacional." : "Read our content policy to understand how we curate our dictionary.",
    url: "https://dicionarioangolano.com/content-policy",
  }),
  keywords: [
    "política de conteúdo",
    "diretrizes",
    "qualidade",
    "dicionário angolano",
    "conteúdo educacional",
    "moderação",
  ],
  };
}

export default function ContentPolicyPage() {
  return <ContentPolicyContent />;
}
