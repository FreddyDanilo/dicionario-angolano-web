import { Metadata } from "next";
import { EditorialGuidelinesContent } from "./components/editorial-guidelines-content";

export const metadata: Metadata = {
  title: "Diretrizes Editoriais - Dicionário Angolano",
  description:
    "Conheça nossos padrões editoriais e processos de criação de conteúdo para o Dicionário Angolano. Garantimos qualidade e precisão em todo nosso material educativo.",
  openGraph: {
    url: `https://dicionarioangolano.com/editorial-guidelines`,
    type: "website",
    title: "Diretrizes Editoriais - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "diretrizes editoriais",
    "padrões de qualidade",
    "processo editorial",
    "dicionário angolano",
    "conteúdo educacional",
    "linguística",
  ],
  alternates: {
    canonical: `https://dicionarioangolano.com/editorial-guidelines`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function EditorialGuidelinesPage() {
  return <EditorialGuidelinesContent />;
}
