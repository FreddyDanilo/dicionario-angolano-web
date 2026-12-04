import { Metadata } from "next";
import { getTotalWords } from "@/domains/dictionary/data-access/word.queries";
import { getCategories } from "@/domains/blog/data-access/category.queries";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { StatisticsContent } from "./components/statistics-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Estatísticas" : "Statistics",
    description: isPt ? "Veja as estatísticas detalhadas do Dicionário angolano: número de palavras, categorias, crescimento e muito mais." : "View statistics about the Angolan Dictionary and the Angolan language.",
    url: "https://dicionarioangolano.com/statistics",
  }),
  keywords: [
    "estatísticas",
    "dados",
    "números",
    "dicionário angolano",
    "português de angola",
    "palavras",
    "crescimento",
    "análise",
  ],
  };
}

export default function StatisticsPage() {
  const { totalWords } = getTotalWords();
  const { categories } = getCategories();
  const { words } = getWords();

  const wordsPerCategory = categories
    .map((category) => {
      const count = words.filter((word) =>
        word.word.toLowerCase().startsWith(category.toLowerCase()),
      ).length;
      return { category: category.toUpperCase(), count };
    })
    .sort((a, b) => b.count - a.count);

  const avgWordLength =
    words.reduce((sum, word) => sum + word.word.length, 0) / words.length;

  const wordsWithExamples = words.filter(
    (word) => word.examples && word.examples.length > 0,
  ).length;

  const wordsWithAudio = words.filter((word) => word.audio).length;
  const wordsWithMultipleMeanings = words.filter(
    (w) => w.meanings.length > 1,
  ).length;

  const partOfSpeechStats = words.reduce(
    (acc, word) => {
      const poses = word.partOfSpeech && word.partOfSpeech.length > 0 ? word.partOfSpeech : ["Não especificado"];
      poses.forEach(pos => {
        acc[pos] = (acc[pos] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>,
  );

  const lengthDistribution = words.reduce(
    (acc, word) => {
      const length = word.word.length;
      const range =
        length <= 3
          ? "1-3"
          : length <= 6
            ? "4-6"
            : length <= 9
              ? "7-9"
              : length <= 12
                ? "10-12"
                : "13+";
      acc[range] = (acc[range] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  /*
   * Plain values only.
   *
   * These used to be objects carrying `icon` and `color` fields ("blue",
   * "green", "purple", "orange") that StatisticsContent never read - dead data
   * that put four colour families in the source for a page that renders none
   * of them, and left the props typed as `any[]`.
   */
  const quickStats = [
    totalWords.toLocaleString(),
    categories.length.toString(),
    avgWordLength.toFixed(1),
    `${Math.round((wordsWithExamples / totalWords) * 100)}%`,
  ];

  return (
    <StatisticsContent
      quickStats={quickStats}
      wordsPerCategory={wordsPerCategory}
      lengthDistribution={lengthDistribution}
      partOfSpeechStats={partOfSpeechStats}
      totalWords={totalWords}
      wordsWithExamples={wordsWithExamples}
      wordsWithAudio={wordsWithAudio}
      wordsWithMultipleMeanings={wordsWithMultipleMeanings}
    />
  );
}
