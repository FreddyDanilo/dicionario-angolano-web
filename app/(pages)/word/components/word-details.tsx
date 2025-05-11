import { Word } from "@/interfaces/word";
import { Fragment } from "react";
import { WordRhymes } from "./word-rhymes";
import { WordExamples } from "./word-examples";
import { WordAuthors } from "./word-authors";
import { WordSuggestionForm } from "./word-suggestion-form";
import { WordPartOfSpeech } from "./word-part-of-speech";
import { WordEnglishMeanings } from "./word-english-meanings";
import { WordHeader } from "./word-header";
import { WordSensitive } from "./word-sensitive";
import { WordMeanings } from "./word-meanings";
import { WordRelated } from "./word-related";

interface Props {
  word: Word;
}

export function WordDetails({ word }: Props) {
  const authors = word.author.split(",");
  const englishMeanings = word["english-meanings"];
  const meanings = word.means;
  const examples = word.examples;

  return (
    <Fragment>
      <WordHeader
        word={word.word}
        audio={word.audio}
        syllables={word.syllables}
      />

      <WordSensitive isSensitive={word.isSensitive} />

      <WordMeanings meanings={meanings} />

      <WordEnglishMeanings meanings={englishMeanings} />

      <WordExamples examples={examples} />

      {word.description && (
        <div className="grid gap-2">
          <h2 className="text-lg font-bold text-gray-700">Descrição</h2>
          <p className="font-bold">{word.description}</p>
        </div>
      )}

      <WordPartOfSpeech pos={word["part-of-speech"]} />

      <WordSuggestionForm word={word.word} />

      <WordRhymes word={word.word} />

      <WordRelated word={word.word} />

      <WordAuthors authors={authors} />
    </Fragment>
  );
}
