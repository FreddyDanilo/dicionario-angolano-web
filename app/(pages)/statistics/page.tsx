import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { getTotalWords } from "@/data-access/get-total-words";
import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { StatisticsCards } from "./components/statistics-cards";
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
      icon: BookOpenIcon,
      title: "Total de Palavras",
      value: totalWords.toLocaleString(),
      description: "Palavras registradas no dicionário",
      color: "blue" as const,
    },
    {
      icon: BarChart3Icon,
      title: "Categorias",
      value: categories.length.toString(),
      description: "Letras do alfabeto com palavras",
      color: "green" as const,
    },
    {
      icon: TrendingUpIcon,
      title: "Tamanho Médio",
      value: avgWordLength.toFixed(1),
      description: "Caracteres por palavra",
      color: "purple" as const,
    },
    {
      icon: UsersIcon,
      title: "Com Exemplos",
      value: `${Math.round((wordsWithExamples / totalWords) * 100)}%`,
      description: "Palavras com exemplos de uso",
      color: "orange" as const,
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Estatísticas" }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">
            Estatísticas do Dicionário
          </h1>
          <p className="text-md text-gray-600">
            Dados e análises sobre o crescimento e conteúdo do nosso dicionário
          </p>
        </div>

        <StatisticsCards stats={quickStats} />

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              Distribuição por Categoria
            </h3>
            <div className="max-h-64 space-y-3 overflow-y-auto">
              {wordsPerCategory.map((item) => (
                <div
                  key={item.category}
                  className="flex items-center justify-between"
                >
                  <span className="font-medium text-gray-700">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-600"
                        style={{
                          width: `${Math.max((item.count / wordsPerCategory[0].count) * 100, 2)}%`,
                        }}
                      />
                    </div>
                    <span className="w-12 text-right text-sm text-gray-600">
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              Distribuição por Tamanho
            </h3>
            <div className="space-y-3">
              {Object.entries(lengthDistribution)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([range, count]) => (
                  <div
                    key={range}
                    className="flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-700">
                      {range} caracteres
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-green-600"
                          style={{
                            width: `${Math.max((count / totalWords) * 100, 2)}%`,
                          }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-md border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              Tipos de Palavras
            </h3>
            <div className="max-h-64 space-y-3 overflow-y-auto">
              {Object.entries(partOfSpeechStats)
                .sort(([, a], [, b]) => b - a)
                .map(([pos, count]) => (
                  <div key={pos} className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{pos}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-purple-600"
                          style={{
                            width: `${Math.max((count / totalWords) * 100, 2)}%`,
                          }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-md border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              Qualidade do Conteúdo
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  Com exemplos de uso
                </span>
                <span className="text-sm text-gray-600">
                  {wordsWithExamples} (
                  {Math.round((wordsWithExamples / totalWords) * 100)}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">Com áudio</span>
                <span className="text-sm text-gray-600">
                  {wordsWithAudio} (
                  {Math.round((wordsWithAudio / totalWords) * 100)}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  Com múltiplos significados
                </span>
                <span className="text-sm text-gray-600">
                  {words.filter((w) => w.means.length > 1).length} (
                  {Math.round(
                    (words.filter((w) => w.means.length > 1).length /
                      totalWords) *
                      100,
                  )}
                  %)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-700">
            Sobre o Crescimento
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-medium text-gray-700">
                Como o dicionário cresce
              </h4>
              <p className="text-sm text-gray-600">
                Nosso dicionário cresce através de contribuições da comunidade,
                pesquisa linguística e documentação do uso cotidiano da língua
                portuguesa em Angola.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-medium text-gray-700">
                Próximos objetivos
              </h4>
              <p className="text-sm text-gray-600">
                Estamos trabalhando para adicionar mais exemplos de uso,
                gravações de áudio e expandir as definições existentes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Estatísticas - Dicionário angolano"
        description="Veja as estatísticas detalhadas do Dicionário angolano"
        url={`https://dicionarioangolano.com/statistics`}
      />
    </div>
  );
}
