import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BookOpenIcon,
  ClockIcon,
  GlobeIcon,
  UsersIcon,
  HeartIcon,
  ArrowRightIcon,
  StarIcon,
  ShieldIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "História da Língua Portuguesa em Angola - Dicionário angolano",
  description:
    "Conheça a rica história da evolução da língua portuguesa em Angola e sua influência cultural única. Descubra como a língua portuguesa se desenvolveu no contexto angolano.",
  openGraph: {
    url: `https://dicionarioangolano.com/language-history`,
    type: "website",
    title: "História da Língua Portuguesa em Angola - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "história",
    "português",
    "Angola",
    "linguística",
    "cultura",
    "evolução",
    "dicionário angolano",
    "português angolano",
    "línguas nacionais",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/language-history` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function LanguageHistoryPage() {
  const historicalPeriods = [
    {
      icon: ClockIcon,
      title: "Período Colonial",
      period: "Século XV - 1975",
      description:
        "Introdução e estabelecimento do português como língua oficial",
      color: "blue",
      highlights: [
        "Primeiro contato com as línguas nacionais",
        "Desenvolvimento de variantes regionais",
        "Influência das línguas bantu",
        "Formação do vocabulário específico",
      ],
    },
    {
      icon: StarIcon,
      title: "Pós-Independência",
      period: "1975 - presente",
      description: "Consolidação da variante angolana e reconhecimento oficial",
      color: "green",
      highlights: [
        "Reconhecimento como língua oficial",
        "Desenvolvimento de políticas linguísticas",
        "Preservação das características locais",
        "Expansão do uso em todos os setores",
      ],
    },
  ];

  const influences = [
    {
      icon: GlobeIcon,
      title: "Línguas Nacionais",
      description: "Principais línguas que influenciaram o português angolano",
      items: [
        "Kimbundu",
        "Umbundu",
        "Kikongo",
        "Tchokwe",
        "Outras línguas bantu",
      ],
    },
    {
      icon: HeartIcon,
      title: "Contribuições Culturais",
      description: "Aspectos culturais integrados na língua",
      items: [
        "Vocabulário específico",
        "Estruturas sintáticas",
        "Padrões entoacionais",
        "Expressões idiomáticas",
      ],
    },
  ];

  const characteristics = [
    {
      title: "Léxico Específico",
      description: "Palavras únicas do português angolano",
      examples: ["bué", "kandengue", "maka", "bazar"],
      color: "blue",
    },
    {
      title: "Adaptações Semânticas",
      description: "Palavras portuguesas com novos significados",
      examples: ["abater", "remar", "bago"],
      color: "green",
    },
    {
      title: "Inovações Sintáticas",
      description: "Estruturas específicas do português angolano",
      examples: ["Uso de 'só' intensificativo", "Ordem dos pronomes"],
      color: "yellow",
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs
        items={[
          { label: "Recursos Educacionais", href: "/educational-resources" },
          { label: "História da Língua Portuguesa em Angola" },
        ]}
      />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">
            História da Língua Portuguesa em Angola
          </h1>
          <p className="text-md text-gray-600">
            Conheça a rica história da evolução da língua portuguesa em Angola e
            sua influência cultural única.
          </p>
        </div>

        <div className="rounded-xl bg-gradient-to-r from-blue-50 to-green-50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <BookOpenIcon className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-700">
              Origens e Desenvolvimento
            </h2>
          </div>
          <p className="mb-4 text-gray-600">
            A presença da língua portuguesa em Angola remonta ao século XV, mas
            sua evolução como variante específica reflete séculos de interação
            cultural e linguística única.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {historicalPeriods.map((period, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <period.icon className={`h-5 w-5 text-${period.color}-600`} />
                  <h3 className="font-semibold text-gray-700">
                    {period.title}
                  </h3>
                </div>
                <p className="mb-2 text-sm text-gray-500">{period.period}</p>
                <p className="mb-3 text-gray-600">{period.description}</p>
                <div className="space-y-1">
                  {period.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div
                        className={`h-2 w-2 rounded-full bg-${period.color}-500`}
                      />
                      <span className="text-sm text-gray-600">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="flex items-center gap-2">
            <UsersIcon className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-700">
              Influências Linguísticas
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {influences.map((influence, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <influence.icon className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-700">
                    {influence.title}
                  </h3>
                </div>
                <p className="mb-3 text-gray-600">{influence.description}</p>
                <ul className="space-y-1">
                  {influence.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <ArrowRightIcon className="h-3 w-3 text-gray-400" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Características Únicas
          </h2>

          <div className="space-y-4">
            {characteristics.map((char, index) => (
              <div
                key={index}
                className={`rounded-xl bg-${char.color}-50 border border-${char.color}-200 p-4`}
              >
                <h3 className="mb-2 font-semibold text-gray-700">
                  {char.title}
                </h3>
                <p className="mb-3 text-gray-600">{char.description}</p>
                <div className="flex flex-wrap gap-2">
                  {char.examples.map((example, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-2 py-1 text-sm bg-${char.color}-100 text-${char.color}-800`}
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldIcon className="h-6 w-6 text-orange-600" />
            <h2 className="text-xl font-semibold text-gray-700">
              Reconhecimento Oficial
            </h2>
          </div>
          <p className="mb-4 text-gray-600">
            O português angolano é reconhecido como variante oficial da língua
            portuguesa e está incluído no Acordo Ortográfico da Língua
            Portuguesa.
          </p>
          <div className="grid gap-3">
            <h3 className="font-semibold text-gray-700">Marcos Importantes:</h3>
            <div className="grid gap-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-600">
                  <strong>1975</strong> - Constituição reconhece o português
                  como língua oficial
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-600">
                  <strong>1990</strong> - Acordo Ortográfico reconhece as
                  variantes nacionais
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-600">
                  <strong>Atualmente</strong> - Políticas linguísticas promovem
                  a variante angolana
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-2 text-lg font-semibold text-blue-900">
            Explore Mais Sobre a Língua Angolana
          </h3>
          <p className="mb-4 text-blue-800">
            Descubra mais recursos educacionais sobre o português angolano e sua
            rica herança cultural.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/educational-resources"
              className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <BookOpenIcon className="h-4 w-4" />
              Recursos Educacionais
            </Link>
            <Link
              href="/study-guides"
              className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100"
            >
              <GlobeIcon className="h-4 w-4" />
              Guias de Estudo
            </Link>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="article"
        title="História da Língua Portuguesa em Angola - Dicionário angolano"
        description="Conheça a rica história da evolução da língua portuguesa em Angola e sua influência cultural única."
        url="https://dicionarioangolano.com/language-history"
        author="Freddy Danilo"
      />
    </div>
  );
}
