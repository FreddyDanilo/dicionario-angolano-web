import { BookOpen, Quote, Tags } from "lucide-react";
import type { Word } from "@/domains/dictionary/domain/word";
import type { RewardCopy } from "@/shared/constants/i18n/rewards";

export default function MissionContent({
  word,
  t,
  isPt,
}: {
  word: Word;
  t: RewardCopy;
  isPt: boolean;
}) {
  const meanings = isPt
    ? word.meanings
    : word.englishMeanings?.length
      ? word.englishMeanings
      : word.meanings;
  const examples = (word.examples ?? []).slice(0, 2);
  const synonyms = word.synonyms ?? [];

  return (
    <div className="grid gap-4">
      <header>
        <p className="text-sm font-semibold text-gray-500">{t.wordOfDay}</p>
        <h1 className="text-4xl font-bold capitalize text-gray-900 md:text-5xl">{word.word}</h1>
        {word.partOfSpeech?.length ? (
          <p className="mt-1 text-sm font-semibold text-gray-500">
            {word.partOfSpeech.join(" · ")}
          </p>
        ) : null}
      </header>

      <section className="rounded-3xl bg-gray-50 p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
          <BookOpen size={20} className="text-gray-600" />
          {t.meanings}
        </h2>
        <ol className="grid list-decimal gap-2 pl-5 text-gray-700">
          {meanings.slice(0, 3).map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ol>
      </section>

      {examples.length ? (
        <section className="rounded-3xl bg-gray-50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
            <Quote size={20} className="text-gray-600" />
            {t.examples}
          </h2>
          <ul className="grid gap-2 text-gray-600">
            {examples.map((ex, i) => (
              <li key={i} className="italic">
                “{isPt ? ex.angolan : ex.english || ex.angolan}”
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {synonyms.length ? (
        <section className="rounded-3xl bg-gray-50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
            <Tags size={20} className="text-gray-600" />
            {t.synonyms}
          </h2>
          <p className="text-gray-600">{synonyms.slice(0, 6).join(", ")}</p>
        </section>
      ) : null}
    </div>
  );
}
