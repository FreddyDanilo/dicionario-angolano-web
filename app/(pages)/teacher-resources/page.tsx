import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  CheckCircleIcon,
  ClipboardListIcon,
  ClockIcon,
  FileTextIcon,
  StarIcon,
  TrendingUpIcon,
} from "lucide-react";
import { Metadata } from "next";
import { activities, assessmentTools, lessonPlans } from "./items";

export const metadata: Metadata = {
  title: "Recursos para Professores - Dicionário Angolano",
  description:
    "Recursos educacionais especializados para professores. Planos de aula, atividades práticas e material didático para ensinar português angolano.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}teacher-resources`,
    type: "website",
    title: "Recursos para Professores - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "recursos para professores",
    "planos de aula",
    "material didático",
    "português angolano",
    "educação",
    "atividades",
    "ensino",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}teacher-resources` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TeacherResourcesPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            { label: "Recursos Educacionais", href: "/educational-resources" },
            { label: "Recursos para Professores" },
          ]}
        />

        <h1 className="text-2xl font-bold text-gray-700">
          Recursos para Professores
        </h1>

        <p className="text-md text-gray-600">
          Materiais especializados para educadores que desejam ensinar português
          angolano. Planos de aula prontos, atividades práticas, ferramentas de
          avaliação e recursos para desenvolvimento profissional.
        </p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Planos de Aula Prontos
          </h2>

          <div className="grid gap-4">
            {lessonPlans.map((plan, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-2 text-lg font-semibold text-gray-700">
                      {plan.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <TrendingUpIcon className="h-4 w-4" />
                        {plan.level}
                      </span>
                      <span className="flex items-center gap-1">
                        <ClockIcon className="h-4 w-4" />
                        {plan.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        Objetivos
                      </h4>
                      <ul className="space-y-1">
                        {plan.objectives.map((objective, objIndex) => (
                          <li key={objIndex} className="flex items-start gap-2">
                            <CheckCircleIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                            <span className="text-sm text-gray-600">
                              {objective}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        Atividades
                      </h4>
                      <ul className="space-y-1">
                        {plan.activities.map((activity, actIndex) => (
                          <li key={actIndex} className="flex items-start gap-2">
                            <StarIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
                            <span className="text-sm text-gray-600">
                              {activity}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        Materiais Necessários
                      </h4>
                      <ul className="space-y-1">
                        {plan.materials.map((material, matIndex) => (
                          <li key={matIndex} className="flex items-start gap-2">
                            <FileTextIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-500" />
                            <span className="text-sm text-gray-600">
                              {material}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        Avaliação
                      </h4>
                      <p className="text-sm text-gray-600">{plan.assessment}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Atividades Práticas
          </h2>

          <div className="grid gap-4">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-2 text-lg font-semibold text-gray-700">
                      {activity.name}
                    </h3>
                    <p className="mb-3 text-gray-600">{activity.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>{activity.level}</span>
                      <span>{activity.duration}</span>
                      <span>{activity.participants}</span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="mb-2 font-semibold text-gray-700">
                      Materiais
                    </h4>
                    <ul className="space-y-1">
                      {activity.materials.map((material, matIndex) => (
                        <li key={matIndex} className="flex items-start gap-2">
                          <ClipboardListIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
                          <span className="text-sm text-gray-600">
                            {material}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 font-semibold text-gray-700">
                      Instruções
                    </h4>
                    <ol className="space-y-1">
                      {activity.instructions.map((instruction, instIndex) => (
                        <li key={instIndex} className="flex items-start gap-2">
                          <span className="mt-0.5 text-xs font-medium text-gray-500">
                            {instIndex + 1}.
                          </span>
                          <span className="text-sm text-gray-600">
                            {instruction}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Ferramentas de Avaliação
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {assessmentTools.map((tool, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 p-6"
              >
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  {tool.type}
                </h3>
                <p className="mb-4 text-sm text-gray-600">{tool.description}</p>

                <div className="space-y-3">
                  <div>
                    <h4 className="mb-1 font-medium text-gray-700">
                      Ferramentas
                    </h4>
                    <ul className="space-y-1">
                      {tool.tools.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-sm text-gray-600">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-1 font-medium text-gray-700">
                      Quando usar
                    </h4>
                    <p className="text-sm text-gray-600">{tool.timing}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title="Recursos para Professores - Dicionário Angolano"
        description="Recursos educacionais especializados para professores ensinarem português angolano"
        url={`${process.env.NEXT_PUBLIC_URL!}teacher-resources`}
      />
    </div>
  );
}
