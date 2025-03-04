import Link from "next/link";
import { PlaySound } from "@/app/components/play-sound";
import { ROUTES } from "@/constants/urls";
import { Word } from "@/interfaces/word";
import { TriangleAlertIcon } from "lucide-react";
import { Fragment } from "react";
import { WordRhymes } from "./word-rhymes";
import { WordExamples } from "./word-examples";
import { pluralize } from "@/helpers/pluralize";
import { WordMeans } from "./word-means";

interface Props {
  word: Word;
}

export function WordDetails({ word }: Props) {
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
          {pluralize({ value: "Significado", size: word.means.length })}
        </h2>

        <WordMeans means={word.means} />
      </div>

      <WordExamples examples={word.examples} />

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
