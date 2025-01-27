import type { Metadata } from "next";
import { RandomWord } from "@/components/random-word";
import { Dudopost } from "@/components/dudopost";
import { WordItem } from "@/components/word-item";
import { getRandomWords } from "@/data-access/get-random-words";

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola - Angolino",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: process.env.NEXT_PUBLIC_URL_NAKED,
    type: "website",
    title: "Dicionário de Português de Angola - Angolino",
    siteName: "Angolino",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  alternates: { canonical: process.env.NEXT_PUBLIC_URL! },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function HomePage() {
  const { words } = getRandomWords({ size: 16 });

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          {words.map((item, index) => (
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
