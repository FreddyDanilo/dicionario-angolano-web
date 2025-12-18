import { Metadata } from "next";
import { getTotalWords } from "@/data-access/get-total-words";
import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { StatisticsContent } from "./components/statistics-content";
import {
  BarChart3Icon,
  TrendingUpIcon,
  BookOpenIcon,
  UsersIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Estatísticas - Dicionário angolano",
  description:
    "Veja as estatísticas detalhadas do Dicionário angolano: número de palavras, categorias, crescimento e muito mais.",
  openGraph: {
    url: `https://dicionarioangolano.com/statistics`,
    type: "website",
    title: "Estatísticas - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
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
  alternates: { canonical: `https://dicionarioangolano.com/statistics` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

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
    (w) => w.means.length > 1,
  ).length;

  const partOfSpeechStats = words.reduce(
    (acc, word) => {
      const pos = word["part-of-speech"] || "Não especificado";
      acc[pos] = (acc[pos] || 0) + 1;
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

  const quickStats = [
    {
      icon: "book",
      value: totalWords.toLocaleString(),
      color: "blue" as const,
    },
    {
      icon: "chart",
      value: categories.length.toString(),
      color: "green" as const,
    },
    {
      icon: "trend",
      value: avgWordLength.toFixed(1),
      color: "purple" as const,
    },
    {
      icon: "users",
      value: `${Math.round((wordsWithExamples / totalWords) * 100)}%`,
      color: "orange" as const,
    },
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
