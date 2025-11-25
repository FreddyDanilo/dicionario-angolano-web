import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  PlayIcon,
  TrendingUpIcon,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { dailyExercises, progressLevels } from "./items";

export const metadata: Metadata = {
  title: "Exercícios Práticos - Dicionário Angolano",
  description:
    "Exercícios práticos para aprender português angolano. Atividades de escrita, escuta, conversação e memorização para todos os níveis.",
  openGraph: {
    url: `https://dicionarioangolano.com/exercises`,
    type: "website",
    title: "Exercícios Práticos - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "exercícios práticos",
    "português angolano",
    "atividades",
    "escrita",
    "escuta",
    "conversação",
    "memorização",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/exercises` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ExercisesPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            { label: "Recursos Educacionais", href: "/educational-resources" },
            { label: "Exercícios Práticos" },
          ]}
        />

        <h1 className="text-2xl font-bold text-gray-700">
          Exercícios Práticos
        </h1>

        <p className="text-md text-gray-600">
          Desenvolva suas habilidades no português angolano através de
          exercícios práticos e estruturados. Pratique escrita, escuta,
          conversação e memorização com atividades baseadas em situações reais.
        </p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Programa Diário de Exercícios
          </h2>

          <div className="grid gap-4">
            {dailyExercises.map((day, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">
                      {day.day}
                    </h3>
                    <p className="text-sm text-gray-600">{day.focus}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <ClockIcon className="h-4 w-4" />
                    {day.time}
                  </div>
                </div>

                <div className="grid gap-2">
                  {day.activities.map((activity, activityIndex) => (
                    <div
                      key={activityIndex}
                      className="flex items-center gap-2"
                    >
                      <CheckCircleIcon className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Progressão por Níveis
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {progressLevels.map((level, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <TrendingUpIcon className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-700">
                    {level.level}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2 font-medium text-gray-700">
                      Vocabulário
                    </h4>
                    <p className="text-sm text-gray-600">{level.vocabulary}</p>
                  </div>

                  <div>
                    <h4 className="mb-2 font-medium text-gray-700">
                      Habilidades
                    </h4>
                    <ul className="space-y-1">
                      {level.skills.map((skill, skillIndex) => (
                        <li key={skillIndex} className="text-sm text-gray-600">
                          • {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 font-medium text-gray-700">
                      Exercícios
                    </h4>
                    <ul className="space-y-1">
                      {level.exercises.map((exercise, exerciseIndex) => (
                        <li
                          key={exerciseIndex}
                          className="text-sm text-gray-600"
                        >
                          • {exercise}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 font-medium text-gray-700">
                      Tempo Diário
                    </h4>
                    <p className="text-sm text-gray-600">{level.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">Comece Agora</h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/quiz"
              className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-3 flex items-center gap-3">
                <PlayIcon className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold text-gray-700">Quiz Interativo</h3>
              </div>
              <p className="mb-3 text-sm text-gray-600">
                Teste seus conhecimentos com nossos quizzes organizados por
                nível
              </p>
              <span className="text-sm font-medium text-blue-600">
                Começar quiz →
              </span>
            </Link>

            <Link
              href="/words"
              className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-3 flex items-center gap-3">
                <BookOpenIcon className="h-5 w-5 text-green-600" />
                <h3 className="font-semibold text-gray-700">
                  Explorar Palavras
                </h3>
              </div>
              <p className="mb-3 text-sm text-gray-600">
                Acesse nosso dicionário completo com áudios e exemplos
              </p>
              <span className="text-sm font-medium text-green-600">
                Ver palavras →
              </span>
            </Link>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title="Exercícios Práticos - Dicionário Angolano"
        description="Exercícios práticos para aprender português angolano com atividades estruturadas"
        url={`https://dicionarioangolano.com/exercises`}
      />
    </div>
  );
}
