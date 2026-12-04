import { Metadata } from "next";
import { EditorialGuidelinesContent } from "./components/editorial-guidelines-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Diretrizes Editoriais" : "Editorial Guidelines",
    description: isPt ? "Conheça nossos padrões editoriais e processos de criação de conteúdo para o Dicionário Angolano. Garantimos qualidade e precisão em todo nosso material educativo." : "Our editorial guidelines for content on the Angolan Dictionary.",
    url: "https://dicionarioangolano.com/editorial-guidelines",
  }),
  keywords: [
    "diretrizes editoriais",
    "padrões de qualidade",
    "processo editorial",
    "dicionário angolano",
    "conteúdo educacional",
    "linguística",
  ],
  };
}

export default function EditorialGuidelinesPage() {
  return <EditorialGuidelinesContent />;
}
