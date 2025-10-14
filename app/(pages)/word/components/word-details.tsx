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
import { WordDescription } from "./word-description";
import { Download } from "@/app/components/download";
import { MistakeFound } from "@/app/components/mistake-found";
import { SharePage } from "@/app/components/share-page";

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
      <WordSensitive isSensitive={word.isSensitive} />

      <header>
        <WordHeader
          word={word.word}
          audio={word.audio}
          syllables={word.syllables}
        />
      </header>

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
        <section>
          <WordDescription description={word.description} />
        </section>
      )}

      <WordPartOfSpeech pos={word["part-of-speech"]} />

      <WordRhymes word={word.word} />

      <WordRelated word={word.word} />

      <Download />

      <WordSuggestionForm word={word.word} />

      <WordAuthors authors={authors} />

      <MistakeFound />

      <SharePage title={word.word} />
    </article>
  );
}
