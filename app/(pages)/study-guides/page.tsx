import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import {
  BookOpenIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Guias de Estudo - Dicionário Angolano",
  description:
    "Guias de estudo estruturados para aprender português angolano de forma progressiva. Desde iniciante até avançado, com exercícios práticos e dicas de memorização.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}study-guides`,
    type: "website",
    title: "Guias de Estudo - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "guias de estudo",
    "português angolano",
    "aprendizado",
    "exercícios",
    "memorização",
    "linguística",
    "cultura angolana",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}study-guides` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function StudyGuidesPage() {
  const studyGuides = [
    {
      level: "Iniciante",
      title: "Primeiros Passos no Português Angolano",
      description: "Aprenda as palavras mais essenciais e suas variações",
      duration: "2-3 semanas",
      color: "green",
      topics: [
        "Cumprimentos e saudações angolanas",
        "Palavras do dia a dia",
        "Números e cores em contexto angolano",
        "Expressões básicas de cortesia",
        "Diferenças com o português brasileiro/europeu",
      ],
      exercises: [
        "Memorização de 50 palavras essenciais",
        "Exercícios de pronúncia com áudio",
        "Diálogos básicos contextualizados",
        "Quiz de reconhecimento auditivo",
      ],
    },
    {
      level: "Intermediário",
      title: "Expandindo o Vocabulário Cultural",
      description: "Explore palavras relacionadas à cultura e tradições",
      duration: "4-5 semanas",
      color: "blue",
      topics: [
        "Culinária angolana",
        "Festividades e tradições",
        "Música e dança",
        "Vida urbana e rural",
        "História e geografia através da linguagem",
      ],
      exercises: [
        "Análise de textos culturais",
        "Criação de frases contextualizadas",
        "Exercícios de sinônimos e antônimos",
        "Prática de escrita criativa",
      ],
    },
    {
      level: "Avançado",
      title: "Domínio Linguístico e Cultural",
      description: "Aprofunde-se nas nuances e variações regionais",
      duration: "6-8 semanas",
      color: "purple",
      topics: [
        "Variações regionais do português angolano",
        "Linguagem formal e informal",
        "Provérbios e expressões idiomáticas",
        "Literatura angolana e linguagem",
        "Análise sociolinguística",
      ],
      exercises: [
        "Análise de textos literários",
        "Debates e discussões temáticas",
        "Produção de textos acadêmicos",
        "Pesquisa linguística independente",
      ],
    },
  ];

  const studyTips = [
    {
      title: "Técnica de Repetição Espaçada",
      description:
        "Revise palavras em intervalos crescentes: 1 dia, 3 dias, 1 semana, 1 mês",
      icon: ClockIcon,
    },
    {
      title: "Contextualização Cultural",
      description:
        "Sempre aprenda palavras dentro de seu contexto cultural e histórico",
      icon: BookOpenIcon,
    },
    {
      title: "Prática Ativa",
      description:
        "Use as palavras em conversas, textos e situações reais do dia a dia",
      icon: CheckCircleIcon,
    },
  ];

  const weeklyPlan = [
    {
      day: "Segunda-feira",
      activities: [
        "Revisar 10 palavras da semana anterior",
        "Aprender 5 palavras novas",
        "Ouvir áudios de pronúncia",
      ],
    },
    {
      day: "Terça-feira",
      activities: [
        "Praticar com quiz interativo",
        "Ler um artigo do blog",
        "Fazer exercícios de escrita",
      ],
    },
    {
      day: "Quarta-feira",
      activities: [
        "Revisar palavras difíceis",
        "Estudar contexto cultural",
        "Praticar pronúncia",
      ],
    },
    {
      day: "Quinta-feira",
      activities: [
        "Fazer quiz de revisão",
        "Explorar palavras relacionadas",
        "Criar frases próprias",
      ],
    },
    {
      day: "Sexta-feira",
      activities: [
        "Revisão geral da semana",
        "Teste de conhecimento",
        "Planejar próxima semana",
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "border-green-200 bg-green-50 text-green-800",
      blue: "border-blue-200 bg-blue-50 text-blue-800",
      purple: "border-purple-200 bg-purple-50 text-purple-800",
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            { label: "Recursos Educacionais", href: "/educational-resources" },
            { label: "Guias de Estudo" },
          ]}
        />

        <h1 className="text-2xl font-bold text-gray-700">Guias de Estudo</h1>

        <p className="text-md text-gray-600">
          Aprenda português angolano de forma estruturada e progressiva. Nossos
          guias são organizados por níveis de dificuldade e incluem exercícios
          práticos, técnicas de memorização e contexto cultural.
        </p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Guias por Nível
          </h2>

          <div className="grid gap-4">
            {studyGuides.map((guide, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${getColorClasses(guide.color)}`}
                      >
                        {guide.level}
                      </span>
                      <span className="text-sm text-gray-500">
                        <ClockIcon className="mr-1 inline h-4 w-4" />
                        {guide.duration}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-gray-700">
                      {guide.title}
                    </h3>
                    <p className="mb-4 text-gray-600">{guide.description}</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="mb-3 font-semibold text-gray-700">
                      Tópicos Abordados
                    </h4>
                    <ul className="space-y-2">
                      {guide.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start gap-2">
                          <CheckCircleIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                          <span className="text-sm text-gray-600">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-gray-700">
                      Exercícios Práticos
                    </h4>
                    <ul className="space-y-2">
                      {guide.exercises.map((exercise, exerciseIndex) => (
                        <li
                          key={exerciseIndex}
                          className="flex items-start gap-2"
                        >
                          <ArrowRightIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
                          <span className="text-sm text-gray-600">
                            {exercise}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Dicas de Estudo Eficaz
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {studyTips.map((tip, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 p-6"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="rounded-full bg-blue-100 p-2">
                    <tip.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-700">{tip.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Plano de Estudo Semanal
          </h2>

          <div className="rounded-md border border-gray-200 p-6">
            <p className="mb-6 text-gray-600">
              Siga este plano estruturado para maximizar seu aprendizado.
              Dedique 30-45 minutos por dia para obter os melhores resultados.
            </p>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {weeklyPlan.map((day, index) => (
                <div key={index} className="rounded-md bg-gray-50 p-4">
                  <h3 className="mb-3 font-semibold text-gray-700">
                    {day.day}
                  </h3>
                  <ul className="space-y-2">
                    {day.activities.map((activity, activityIndex) => (
                      <li
                        key={activityIndex}
                        className="flex items-start gap-2"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                        <span className="text-sm text-gray-600">
                          {activity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Recursos Complementares
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/quiz"
              className="rounded-md border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="mb-2 font-semibold text-gray-700">
                Quizzes Interativos
              </h3>
              <p className="mb-3 text-sm text-gray-600">
                Teste seus conhecimentos com nossos quizzes organizados por tema
              </p>
              <span className="text-sm font-medium text-blue-600">
                Começar agora →
              </span>
            </Link>

            <Link
              href="/blog"
              className="rounded-md border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="mb-2 font-semibold text-gray-700">
                Blog Educativo
              </h3>
              <p className="mb-3 text-sm text-gray-600">
                Artigos aprofundados sobre cultura e linguística angolana
              </p>
              <span className="text-sm font-medium text-blue-600">
                Ler artigos →
              </span>
            </Link>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title="Guias de Estudo - Dicionário Angolano"
        description="Guias de estudo estruturados para aprender português angolano de forma progressiva"
        url={`${process.env.NEXT_PUBLIC_URL!}study-guides`}
      />
    </div>
  );
}
