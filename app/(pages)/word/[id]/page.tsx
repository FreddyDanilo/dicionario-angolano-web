import { RandomWord } from "@/components/random-word";
import { Download } from "@/components/download";
import { Metadata } from "next";
import { Dudopost } from "@/components/dudopost";
import { getWord } from "@/data-access/get-word";
import { WordDetails } from "../components/word-details";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) return { title: "Palavra não encontrada" };

  return {
    title: `${word.word} - Angolino, Dicionário de Português de Angola`,
    description: `A palavra ${word.word} significa - ${word.means[0]}`,
    openGraph: {
      url: `https://angolino.freddydanilo.com/word/${word.word}`,
      type: "website",
      title: `${word.word} - Angolino, Dicionário de Português de Angola`,
      siteName: "Angolino",
      images: [`https://angolino.freddydanilo.com/words/${word.word}.png`],
    },
    keywords: word.means.join(", "),
    metadataBase: new URL(
      "https://angolino.freddydanilo.com/word/" + word.word,
    ),
    alternates: { canonical: "/" },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default async function WordPage(props: Props) {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) return <p>{decodeURIComponent(id)}</p>;

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <WordDetails word={word} />
        <Download />
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />
        <Dudopost />
      </div>
    </div>
  );
}
