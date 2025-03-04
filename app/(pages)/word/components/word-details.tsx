import Link from "next/link";
import { PlaySound } from "@/app/components/play-sound";
import { ROUTES } from "@/constants/urls";
import { getWord } from "@/data-access/get-word";
import { Example, Word } from "@/interfaces/word";
import { TriangleAlertIcon } from "lucide-react";
import { Fragment } from "react";
import { WordRhymes } from "./word-rhymes";

interface Props {
  word: Word;
}

export function WordDetails({ word }: Props) {
  const normalizeString = (value: string, size: Example[] | string[]) => {
    const plural = size.length > 1 ? "s" : "";
    return value + plural;
  };

  const checkLink = (item: string) => {
    const selected = item.split(",")[0].trim();
    const result = getWord({ word: selected });
    if (result.word) return `/word/${result.word.word}`;
    return null;
  };

  return (
    <Fragment>
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold capitalize">
            <Link
              href={ROUTES.word + `/${word?.word}`}
              className="hover:underline"
            >
              {word?.word}
            </Link>
          </h1>
          <PlaySound audio={word.audio} />
        </div>

        <p
          className="pl-4 text-sm font-bold text-gray-700"
          title="Separação silábica"
        >
          • {word.syllables}
        </p>
      </div>

      {word.isSensitive && (
        <div className="grid gap-2">
          <h2 className="flex items-center gap-1 text-lg font-bold text-gray-700">
            <TriangleAlertIcon size={22} className="text-yellow-500" />
            Alerta
          </h2>
          <p className="font-bold">
            Esta palavra pode ser sensível, ofensiva ou pejorativa. Ela pode se
            referir a partes do corpo ou funções biológicas. Recomendamos usá-la
            com cuidado e respeito, dependendo do contexto e da audiência.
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
              {mean.split(",").map((item, i, array) => {
                const link = checkLink(item);
                return link ? (
                  <span>
                    <Link
                      href={link}
                      key={i + item}
                      className="cursor-pointer hover:underline"
                    >
                      {item}
                    </Link>
                    {i + 1 !== array.length ? ", " : ""}
                  </span>
                ) : (
                  <span key={item}>
                    {item + (i + 1 !== array.length ? ", " : "")}
                  </span>
                );
              })}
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

      <WordRhymes word={word.word} />

      <div className="grid gap-2">
        <h2 className="text-lg font-bold text-gray-700">Créditos</h2>

        <div className="grid gap-2 pl-4">
          {word.author.split(",").map((author, index) => (
            <p className="font-bold" key={index + author}>
              {author.trim()}
            </p>
          ))}
        </div>
      </div>
    </Fragment>
  );
}
