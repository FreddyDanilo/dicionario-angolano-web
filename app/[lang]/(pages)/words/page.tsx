import type { Metadata } from "next";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { WordsContent } from "./components/words-content";
import { RandomWordServer } from "@/domains/dictionary/presentation/random-word-server";

import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Todas as Palavras - Dicionário Angolano" : "All Words - Angolan Dictionary",
    description: isPt 
      ? "Explore o maior Dicionário de Português de Angola. Descubra expressões culturais e o autêntico vocabulário angolano com traduções detalhadas." 
      : "Explore the largest Angolan Portuguese Dictionary. Discover cultural expressions and authentic Angolan vocabulary with detailed translations.",
    url: "https://dicionarioangolano.com/words",
  }),
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé", "palavras angolanas", "angolan words"],
  };
}

export default function WordsPage() {
  const { words } = getWords();

  return <WordsContent words={words} randomWordSlot={<RandomWordServer />} />;
}
