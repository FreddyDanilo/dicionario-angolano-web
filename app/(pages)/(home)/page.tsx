import type { Metadata } from "next";
import { RandomWord } from "@/components/random-word";
import { Categories } from "@/components/categories";
import { Dudopost } from "@/components/dudopost";
import { WordItem } from "@/components/word-item";
import { getWords } from "@/data-access/get-words";

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola - Angolino",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: "https://angolino.freddydanilo.com",
    type: "website",
    title: "Dicionário de Português de Angola - Angolino",
    siteName: "Angolino",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function HomePage() {
  const { words } = getWords();
  // const wordsOrdered = words.sort(() => Math.random() - 0.5).slice(0, 20);
  const wordsOrdered = words.sort((a, b) => a.word.localeCompare(b.word));

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <Categories />

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          {wordsOrdered.map((item, index) => (
            <WordItem item={item} key={index + item.word} />
          ))}
        </div>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <Dudopost />
        </div>
      </div>
    </div>
  );
}
