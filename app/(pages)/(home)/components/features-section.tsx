import { BookOpenIcon, SearchIcon, GlobeIcon, UsersIcon } from "lucide-react";
import Link from "next/link";

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpenIcon,
      title: "Dicionário Completo",
      description:
        "Acesso a milhares de palavras do português angolano com significados detalhados",
      link: "/words",
      linkText: "Ver palavras",
    },
    {
      icon: SearchIcon,
      title: "Busca Inteligente",
      description:
        "Encontre palavras mesmo com grafias diferentes através do nosso algoritmo avançado",
      link: "/words",
      linkText: "Pesquisar",
    },
    {
      icon: GlobeIcon,
      title: "Blog Educativo",
      description:
        "Artigos sobre cultura, linguística e história da língua portuguesa em Angola",
      link: "/blog",
      linkText: "Ler artigos",
    },
    {
      icon: UsersIcon,
      title: "Quiz Interativo",
      description:
        "Teste seus conhecimentos com quizzes sobre o português angolano",
      link: "/quiz",
      linkText: "Fazer quiz",
    },
  ];

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-[1080px] px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-700">
            Recursos do Dicionário Angolano
          </h2>
          <p className="text-gray-600">
            Descubra todas as ferramentas disponíveis para aprender e explorar o
            português angolano
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-md border border-gray-200 p-6 text-center transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-700">
                {feature.title}
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                {feature.description}
              </p>
              <Link
                href={feature.link}
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                {feature.linkText}
                <span className="ml-1">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
