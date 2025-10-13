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
      title: "Busca Avançada",
      description:
        "Encontre palavras mesmo com grafias diferentes através do nosso algoritmo avançado",
      link: "/search",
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
      <div className="mx-auto px-4 max-w-[1080px]">
        <div className="mb-8 text-center">
          <h2 className="mb-2 font-bold text-gray-700 text-2xl">
            Recursos do Dicionário Angolano
          </h2>
          <p className="text-gray-600">
            Descubra todas as ferramentas disponíveis para aprender e explorar o
            português angolano
          </p>
        </div>

        <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="hover:shadow-lg p-6 border border-gray-200 rounded-md text-center transition-shadow"
            >
              <div className="inline-flex justify-center items-center bg-blue-100 mb-4 rounded-full w-12 h-12">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-2 font-semibold text-gray-700 text-lg">
                {feature.title}
              </h3>
              <p className="mb-4 text-gray-600 text-sm">
                {feature.description}
              </p>
              <Link
                href={feature.link}
                className="inline-flex items-center font-medium text-blue-600 hover:text-blue-800 text-sm"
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
