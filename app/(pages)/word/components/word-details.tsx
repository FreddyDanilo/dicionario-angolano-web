import { Word } from "@/interfaces/word";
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
    <article className="grid gap-4">
      <header>
        <WordHeader
          word={word.word}
          audio={word.audio}
          syllables={word.syllables}
        />
      </header>

      <WordSensitive isSensitive={word.isSensitive} />

      <section>
        <WordMeanings meanings={meanings} />
      </section>

      {englishMeanings.length > 0 && (
        <section>
          <WordEnglishMeanings meanings={englishMeanings} />
        </section>
      )}

      {examples && examples.length > 0 && (
        <section>
          <WordExamples examples={examples} />
        </section>
      )}

      {word.description && (
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-700">
            <span className="text-blue-600">📝</span>
            Descrição
          </h2>
          <p className="leading-relaxed text-gray-700">{word.description}</p>
        </section>
      )}

      <section>
        <WordPartOfSpeech pos={word["part-of-speech"]} />
      </section>

      <section>
        <WordRhymes word={word.word} />
      </section>

      <section>
        <WordRelated word={word.word} />
      </section>

      <section className="border-t border-gray-200 pt-6">
        <WordSuggestionForm word={word.word} />
      </section>

      <footer className="border-t border-gray-200 pt-4">
        <WordAuthors authors={authors} />
      </footer>
    </article>
  );
}
