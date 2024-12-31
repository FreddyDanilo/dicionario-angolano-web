import Link from "next/link";
import { RandomWord } from "@/components/random-word";
import { Example } from "@/interfaces/word";
import { Download } from "@/components/download";
import { Metadata } from "next";
import { PlaySound } from "@/components/play-sound";
import { Dudopost } from "@/components/dudopost";
import { getWord } from "@/data-access/get-word";
import { TriangleAlertIcon } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  const { id } = params;

  const { word } = getWord({ word: id });

  if (!word) return { title: "Palavra não encontrada" };

  return {
    title: word.word,
    description: `A palavra ${word.word} significa - ${word.means[0]}`,
    openGraph: {
      url: `https://angolino.freddydanilo.com/word/${word.word}`,
      type: "website",
      title: word.word,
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
  const params = await props.params;

  const { id } = params;

  const { word } = getWord({ word: id });

  if (!word) return <p>{decodeURIComponent(id)}</p>;

  const normalizeString = (value: string, size: Example[] | string[]) => {
    const plural = size.length > 1 ? "s" : "";
    return value + plural;
  };

  const checkLink = (item: string) => {
    const selected = item.split(",")[0].trim();
    const result = getWord({ word: selected });
    if (result.word) return `/word/${result.word.word}`;
    return `/word/${id}`;
  };

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold capitalize">{word?.word}</h1>
          <PlaySound word={word.word} />
        </div>

        {word.isSensitive && (
          <div className="grid gap-2">
            <h2 className="flex items-center gap-1 text-lg font-bold text-gray-700">
              <TriangleAlertIcon size={22} className="text-yellow-500" />
              Alerta
            </h2>
            <p className="font-bold">
              Esta palavra pode ser sensível, ofensiva ou pejorativa. Ela pode
              se referir a partes do corpo ou funções biológicas. Recomendamos
              usá-la com cuidado e respeito, dependendo do contexto e da
              audiência.
            </p>
          </div>
        )}

        <div className="grid gap-2">
          <h2 className="text-lg font-bold text-gray-700">
            {normalizeString("Significado", word.means)}
          </h2>

          <div className="grid gap-2 pl-4">
            {word.means.map((mean, index) => (
              <p key={index + mean} className="font-bold">
                {index + 1}.{" "}
                {mean.split(",").map((item, i, array) => (
                  <Link
                    href={checkLink(item)}
                    key={i + item}
                    className="cursor-pointer hover:underline"
                  >
                    {item + (i + 1 !== array.length ? ", " : "")}
                  </Link>
                ))}
              </p>
            ))}
          </div>
        </div>

        {word.examples && (
          <div className="grid gap-2">
            <h2 className="text-lg font-bold text-gray-700">
              {normalizeString("Exemplo", word.examples)}
            </h2>

            <div className="grid gap-2 pl-2">
              {word.examples.map((example, index) => (
                <div className="border-l-2 border-black pl-2" key={index}>
                  <p className="font-bold">{example.withKey}</p>
                  <p className="font-bold">{example.withoutKey}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {word.description && (
          <div className="grid gap-2">
            <h2 className="text-lg font-bold text-gray-700">Descrição</h2>
            <p className="font-bold">{word.description}</p>
          </div>
        )}

        <div className="grid gap-2">
          <h2 className="text-lg font-bold text-gray-700">Créditos</h2>

          <div className="grid gap-4 pl-4">
            {word.author.split(",").map((author, index) => (
              <p className="font-bold" key={index + author}>
                {author.trim()}
              </p>
            ))}
          </div>
        </div>

        <Download />
      </div>

      <div className="flex flex-col gap-4">
        <RandomWord />
        <Dudopost />
      </div>
    </div>
  );
}
