import Link from "next/link";
import { PlaySound } from "@/app/components/play-sound";
import { ROUTES } from "@/constants/urls";
import { Word } from "@/interfaces/word";
import { LanguagesIcon, TriangleAlertIcon } from "lucide-react";
import { Fragment } from "react";
import { WordRhymes } from "./word-rhymes";
import { WordExamples } from "./word-examples";
import { pluralize } from "@/helpers/pluralize";
import { WordMeans } from "./word-means";
import { WordAuthors } from "./word-authors";
import { WordSuggestionForm } from "./word-suggestion-form";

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
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
            <TriangleAlertIcon size={18} className="text-yellow-500" />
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

      {word["english-meanings"].length > 0 && (
        <div className="grid gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
            <LanguagesIcon size={18} />
            {pluralize({
              value: "Meaning",
              size: word["english-meanings"].length,
            })}{" "}
            in english
          </h2>

          <WordMeans means={word["english-meanings"]} />
        </div>
      )}

      <WordExamples examples={word.examples} />

      {word.description && (
        <div className="grid gap-2">
          <h2 className="text-lg font-bold text-gray-700">Descrição</h2>
          <p className="font-bold">{word.description}</p>
        </div>
      )}

      {word["part-of-speech"] && (
        <div className="grid gap-2">
          <h2 className="text-lg font-bold text-gray-700">Classe gramatical</h2>
          <p className="font-bold capitalize">{word["part-of-speech"]}</p>
        </div>
      )}

      <WordRhymes word={word.word} />

      <WordSuggestionForm word={word.word} />

      <WordAuthors authors={word.author.split(",")} />
    </Fragment>
  );
}
