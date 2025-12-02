import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

export function UsefulLinksSection() {
  const links = [
    {
      category: "Navegação Principal",
      items: [
        {
          title: "Todas as Palavras",
          href: "/words",
          description: "Explore nosso dicionário completo",
        },
        {
          title: "Categorias",
          href: "/category/a",
          description: "Palavras organizadas por letra",
        },
        // {
        //   title: "Blog",
        //   href: "/blog",
        //   description: "Artigos sobre cultura e linguística",
        // },
        {
          title: "Quiz",
          href: "/quiz",
          description: "Teste seus conhecimentos",
        },
        {
          title: "Busca Avançada",
          href: "/search",
          description: "Pesquise com filtros específicos",
        },
        {
          title: "Recursos Educacionais",
          href: "/educational-resources",
          description: "Materiais didáticos e guias",
        },
        {
          title: "Estatísticas",
          href: "/statistics",
          description: "Dados do dicionário",
        },
        {
          title: "História da Língua",
          href: "/language-history",
          description: "Evolução do português angolano",
        },
      ],
    },
    {
      category: "Informações",
      items: [
        {
          title: "Sobre Nós",
          href: "/about-us",
          description: "Conheça nossa missão e história",
        },
        {
          title: "Contato",
          href: "/contact",
          description: "Entre em contato conosco",
        },
        {
          title: "FAQ",
          href: "/faq",
          description: "Perguntas frequentes",
        },

        {
          title: "Como Contribuir",
          href: "/contribute",
          description: "Ajude a expandir o dicionário",
        },
        {
          title: "Transparência",
          href: "/transparency",
          description: "Informações sobre o projeto",
        },
        {
          title: "Política de Privacidade",
          href: "/privacy-policy",
          description: "Como protegemos seus dados",
        },
        {
          title: "Política de Conteúdo",
          href: "/content-policy",
          description: "Nossas diretrizes de conteúdo",
        },
        {
          title: "Diretrizes Editoriais",
          href: "/editorial-guidelines",
          description: "Nossos padrões de qualidade",
        },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-[1080px] px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-700">Links Úteis</h2>
          <p className="text-gray-600">
            Navegue facilmente por todas as seções do nosso site
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {links.map((section) => (
            <div key={section.category} className="rounded-xl bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-700">
                {section.category}
              </h3>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50"
                  >
                    <ArrowRightIcon className="mt-0.5 h-4 w-4 text-red-600 transition-transform group-hover:translate-x-1" />
                    <div>
                      <h4 className="font-medium text-gray-700 group-hover:text-red-600">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
