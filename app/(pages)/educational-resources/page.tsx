import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import {
  BookOpenIcon,
  GraduationCapIcon,
  UsersIcon,
  FileTextIcon,
  HeadphonesIcon,
  PenToolIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Recursos Educacionais - Dicionário Angolano",
  description:
    "Explore nossos recursos educacionais para aprender sobre o português angolano. Materiais didáticos, guias de estudo e ferramentas para professores e estudantes.",
  openGraph: {
    url: `https://dicionarioangolano.com/educational-resources`,
    type: "website",
    title: "Recursos Educacionais - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "recursos educacionais",
    "materiais didáticos",
    "português angolano",
    "educação",
    "linguística",
    "cultura angolana",
    "professores",
    "estudantes",
  ],
  alternates: {
    canonical: `https://dicionarioangolano.com/educational-resources`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function EducationalResourcesPage() {
  const resources = [
    {
      icon: BookOpenIcon,
      title: "Dicionário Completo",
      description:
        "Acesso a milhares de palavras com definições detalhadas, exemplos e contexto cultural",
      link: "/words",
      features: [
        "Definições precisas e contextualizadas",
        "Exemplos de uso real",
        "Áudio para pronúncia",
        "Informações culturais",
      ],
    },
    {
      icon: FileTextIcon,
      title: "Blog Educativo",
      description:
        "Artigos sobre linguística, cultura e história da língua portuguesa em Angola",
      link: "/blog",
      features: [
        "Artigos escritos por especialistas",
        "Conteúdo atualizado regularmente",
        "Temas variados sobre cultura angolana",
        "Análises linguísticas aprofundadas",
      ],
    },
    {
      icon: HeadphonesIcon,
      title: "Quizzes Interativos",
      description:
        "Teste seus conhecimentos sobre o português angolano de forma divertida",
      link: "/quiz",
      features: [
        "Diferentes níveis de dificuldade",
        "Feedback educativo",
        "Temas culturais e linguísticos",
        "Acompanhamento de progresso",
      ],
    },
    {
      icon: HeadphonesIcon,
      title: "Recursos de Áudio",
      description: "Aprenda a pronúncia correta das palavras angolanas",
      link: "/words",
      features: [
        "Áudio de alta qualidade",
        "Pronúncia nativa",
        "Diferentes sotaques regionais",
        "Exercícios de escuta",
      ],
    },
    {
      icon: FileTextIcon,
      title: "Guias de Estudo",
      description:
        "Guias estruturados para aprendizado progressivo de português angolano",
      link: "/study-guides",
      features: [
        "Planos de estudo por níveis",
        "Técnicas de memorização",
        "Cronograma semanal",
        "Dicas de estudo eficaz",
      ],
    },
    {
      icon: PenToolIcon,
      title: "Exercícios Práticos",
      description:
        "Atividades interativas para praticar habilidades linguísticas",
      link: "/exercises",
      features: [
        "Exercícios de escrita e escuta",
        "Atividades de conversação",
        "Técnicas de memorização",
        "Progressão por níveis",
      ],
    },
    {
      icon: GraduationCapIcon,
      title: "Recursos para Professores",
      description: "Materiais didáticos e planos de aula para educadores",
      link: "/teacher-resources",
      features: [
        "Planos de aula prontos",
        "Atividades para sala de aula",
        "Ferramentas de avaliação",
        "Desenvolvimento profissional",
      ],
    },
  ];

  const audienceGuides = [
    {
      icon: GraduationCapIcon,
      title: "Para Professores",
      description: "Recursos especializados para educadores",
      content: [
        "Planos de aula sugeridos",
        "Atividades práticas",
        "Guias de avaliação",
      ],
    },
    {
      icon: UsersIcon,
      title: "Para Estudantes",
      description: "Materiais de estudo e prática",
      content: [
        "Exercícios progressivos",
        "Técnicas de memorização",
        "Dicas de estudo",
        "Recursos de revisão",
      ],
    },
    {
      icon: BookOpenIcon,
      title: "Para Pesquisadores",
      description: "Recursos para pesquisa acadêmica",
      content: [
        "Bases de dados linguísticas",
        "Referências bibliográficas",
        "Metodologia de pesquisa",
        "Colaboração acadêmica",
      ],
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: "Recursos Educacionais" }]} />

        <h1 className="text-2xl font-bold text-gray-700">
          Recursos Educacionais
        </h1>

        <p className="text-md text-gray-600">
          Explore nossos recursos educacionais cuidadosamente desenvolvidos para
          apoiar o aprendizado do português angolano. Nossos materiais são
          adequados para estudantes, professores, pesquisadores e qualquer
          pessoa interessada em conhecer a rica cultura linguística de Angola.
        </p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Recursos Principais
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {resources.map((resource) => (
              <div
                key={resource.title}
                className="rounded-md border border-gray-200 p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex items-start gap-3">
                  <div className="rounded-full bg-blue-100 p-3">
                    <resource.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-700">
                      {resource.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {resource.description}
                    </p>
                  </div>
                </div>

                <ul className="mb-4 space-y-1 text-sm text-gray-600">
                  {resource.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={resource.link}
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  Explorar recurso
                  <span className="ml-1">→</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Guias por Audiência
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {audienceGuides.map((guide) => (
              <div
                key={guide.title}
                className="rounded-md border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-full bg-green-100 p-3">
                    <guide.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-gray-600">{guide.description}</p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  {guide.content.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Como Usar Nossos Recursos
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-md bg-blue-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-blue-900">
                Iniciantes
              </h3>
              <ol className="space-y-2 text-sm text-blue-800">
                <li className="flex gap-2">
                  <span className="font-semibold">1.</span>
                  Comece explorando as palavras mais comuns
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold">2.</span>
                  Use os recursos de áudio para aprender a pronúncia
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold">3.</span>
                  Pratique com nossos quizzes básicos
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold">4.</span>
                  Leia nossos artigos introdutórios no blog
                </li>
              </ol>
            </div>

            <div className="rounded-md bg-green-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-green-900">
                Avançados
              </h3>
              <ol className="space-y-2 text-sm text-green-800">
                <li className="flex gap-2">
                  <span className="font-semibold">1.</span>
                  Explore palavras específicas por categoria
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold">2.</span>
                  Utilize a busca avançada para pesquisas específicas
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold">3.</span>
                  Contribua com sugestões e correções
                </li>
              </ol>
            </div>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="website"
        title="Recursos Educacionais - Dicionário Angolano"
        description="Explore nossos recursos educacionais para aprender sobre o português angolano"
        url={`https://dicionarioangolano.com/educational-resources`}
      />
    </div>
  );
}
