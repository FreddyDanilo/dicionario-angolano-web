import type { Metadata } from "next";
import { getWords } from "@/data-access/get-words";
import { WordsContent } from "./components/words-content";

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL}words`,
    type: "website",
    title: "Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  alternates: { canonical: `https://dicionarioangolano.com/words` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function WordsPage() {
  const { words } = getWords();

  return <WordsContent words={words} />;
}
