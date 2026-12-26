import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { Download } from "@/shared/ui/download";
import { Tags } from "lucide-react";
import { MistakeFound } from "@/shared/ui/mistake-found";
import { SharePage } from "@/shared/ui/share-page";
import { Word } from "@/domains/dictionary/domain/word";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { WordAuthors } from "./word-authors";
import { WordDescription } from "./word-description";
import { WordEnglishMeanings } from "./word-english-meanings";
import { WordExamples } from "./word-examples";
import { WordHeader } from "./word-header";
import { WordIllustration } from "./word-illustration";
import { WordMeanings } from "./word-meanings";
import { WordPartOfSpeech } from "./word-part-of-speech";
import { WordRelated } from "./word-related";
import { WordRhymes } from "./word-rhymes";
import { WordSensitive } from "./word-sensitive";

import { translations } from "@/shared/constants/translations";
import { Locale } from "@/i18n.config";

interface Props {
 word: Word;
 lang: Locale;
}

export function WordDetails({ word, lang }: Props) {
  const t = translations[lang as "pt" | "en"].word.sections;
  const { words: allWords } = getWords();
  const validWords = new Set(allWords.map((w) => w.word.toLowerCase()));

  const authors = word.author;
  const englishMeanings = word.englishMeanings;
  const meanings = word.meanings;
  const examples = word.examples;
  const synonyms = word.synonyms || [];
 const antonyms = word.antonyms || [];

 return (
 <div className="grid gap-4">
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

 {(synonyms.length > 0 || antonyms.length > 0) && (
  <section className={`grid gap-4 ${synonyms.length > 0 && antonyms.length > 0 ? "md:grid-cols-2" : "grid-cols-1"}`}>
  {synonyms.length > 0 && (
  <div className="rounded-3xl bg-gray-50 p-6">
  <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
    <Tags size={20} className="text-gray-600" />
    {t.synonyms}
  </h2>
  <div className="flex flex-wrap gap-2">
  {synonyms.map((syn, idx) => {
    const isValid = validWords.has(syn.toLowerCase());
    const baseClass = "flex items-center justify-center rounded-xl bg-white px-4 py-2 text-center font-semibold text-gray-800 transition-colors";
    
    if (isValid) {
      return (
        <Link key={idx} href={`${ROUTES.word}/${syn}`} className={`${baseClass} hover:bg-gray-200 hover:text-gray-900 border border-transparent`}>
          {capitalizeFirst(syn)}
        </Link>
      );
    }
    
    return (
      <span key={idx} className={`${baseClass} opacity-70 border border-gray-200`}>
        {capitalizeFirst(syn)}
      </span>
    );
  })}
  </div>
  </div>
  )}
  
  {antonyms.length > 0 && (
  <div className="rounded-3xl bg-gray-50 p-6">
  <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
    <Tags size={20} className="text-gray-600" />
    {t.antonyms}
  </h2>
  <div className="flex flex-wrap gap-2">
  {antonyms.map((ant, idx) => {
    const isValid = validWords.has(ant.toLowerCase());
    const baseClass = "flex items-center justify-center rounded-xl bg-white px-4 py-2 text-center font-semibold text-gray-800 transition-colors";
    
    if (isValid) {
      return (
        <Link key={idx} href={`${ROUTES.word}/${ant}`} className={`${baseClass} hover:bg-gray-200 hover:text-gray-900 border border-transparent`}>
          {capitalizeFirst(ant)}
        </Link>
      );
    }
    
    return (
      <span key={idx} className={`${baseClass} opacity-70 border border-gray-200`}>
        {capitalizeFirst(ant)}
      </span>
    );
  })}
  </div>
  </div>
  )}
  </section>
  )}

 <BannerHorizontalAds />

 {examples && examples.length > 0 && (
 <section>
 <WordExamples examples={examples} />
 </section>
 )}

 {(word.description || word.englishDescription) && (
 <section>
 <WordDescription
 description={word.description || word.englishDescription || ""}
 englishDescription={word.englishDescription}
 />
 </section>
 )}

 <WordPartOfSpeech poses={word.partOfSpeech} />

 <WordRhymes word={word.word} />

 <WordRelated word={word.word} />

 <Download />

 {word.author && <WordAuthors authors={authors} />}

 <MistakeFound />

 <SharePage title={word.word} />

 {/* Visible page image - required for the illustration to be eligible in
     Google Images (an og:image alone is not indexed as page content).
     It sits at the end of the article, after the share actions and the ad. */}
 <WordIllustration
 word={word.word}
 lang={lang}
 meanings={meanings}
 englishMeanings={englishMeanings}
 />
 </div>
 );
}
