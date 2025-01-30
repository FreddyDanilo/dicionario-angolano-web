import { RandomWord } from "@/components/random-word";
import { Download } from "@/components/download";
import { Metadata } from "next";
import { Dudopost } from "@/components/dudopost";
import { getWord } from "@/data-access/get-word";
import { WordDetails } from "../components/word-details";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/urls";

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
      url: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}`,
      type: "website",
      title: `${word.word} - Angolino, Dicionário de Português de Angola`,
      siteName: "Angolino",
      images: [`${process.env.NEXT_PUBLIC_URL!}words/${word.word}.png`],
    },
    keywords:
      word.means.join(", ") +
      `, Significado da palavra ${word.word}` +
      `, ${word.word} significado` +
      `, Significado da palavra ${word.word} Angola` +
      `, ${word.word} significado Angola` +
      ", angolino" +
      ", Dicionário de Português de Angola" +
      ", Português de Angola" +
      ", Português angolano" +
      ", dicionário angolano",
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}word/${word.word}/`,
    },
    authors: [
      { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
    ],
  };
}

export default async function WordPage(props: Props) {
  const { id } = await props.params;
  const { word } = getWord({ word: id });

  if (!word) return redirect(ROUTES.words);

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
