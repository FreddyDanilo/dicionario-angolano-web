import { Download } from "@/app/components/download";
import { MistakeFound } from "@/app/components/mistake-found";
import { SharePage } from "@/app/components/share-page";
import { Word } from "@/interfaces/word";
import { WordAuthors } from "./word-authors";
import { WordDescription } from "./word-description";
import { WordEnglishMeanings } from "./word-english-meanings";
import { WordExamples } from "./word-examples";
import { WordHeader } from "./word-header";
import { WordMeanings } from "./word-meanings";
import { WordPartOfSpeech } from "./word-part-of-speech";
import { WordRelated } from "./word-related";
import { WordRhymes } from "./word-rhymes";
import { WordSensitive } from "./word-sensitive";
import { WordSuggestionForm } from "./word-suggestion-form";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";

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

      <BannerHorizontalAds />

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

      {/* <ReviewerCard reviewer={professionals[0]} word={word.word} /> */}

      <WordAuthors authors={authors} />

      <MistakeFound />

      <SharePage title={word.word} />

      <BannerHorizontalAds />
    </article>
  );
}
