import {
  BookOpenIcon,
  FilterIcon,
  LightbulbIcon,
  SearchIcon,
} from "lucide-react";

export function SearchTips() {
  const tips = [
    {
      icon: SearchIcon,
      title: "Busca Inteligente",
      description:
        "Nosso sistema encontra palavras mesmo com grafias diferentes. Tente 'cuanza' para encontrar 'kwanza'.",
    },
    {
      icon: FilterIcon,
      title: "Use Filtros",
      description:
        "Combine diferentes filtros para encontrar exatamente o que procura. Categoria + tamanho pode ser muito útil.",
    },
    {
      icon: BookOpenIcon,
      title: "Explore Categorias",
      description:
        "Se não souber a palavra exata, navegue pelas categorias por letra inicial.",
    },
  ];

  const examples = [
    {
      search: "mwangolé",
      description: "Encontra palavras relacionadas à cultura angolana",
    },
    {
      search: "Categoria: K",
      description: "Mostra todas as palavras que começam com K",
    },
    {
      search: "Tamanho: 3-5",
      description: "Filtra palavras com 3 a 5 caracteres",
    },
  ];

  return (
    <div className="grid gap-4">
      <div className="rounded-md border border-amber-200 bg-amber-50 p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-amber-900">
          <LightbulbIcon size={20} />
          Dicas de Busca
        </h3>

        <div className="grid gap-4">
          {tips.map((tip, index) => (
            <div key={index} className="flex gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-100">
                <tip.icon size={16} className="text-amber-600" />
              </div>
              <div>
                <h4 className="mb-1 font-medium text-amber-900">{tip.title}</h4>
                <p className="text-sm text-amber-800">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-blue-200 bg-blue-50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-blue-900">
          Exemplos de Busca
        </h3>

        <div className="grid gap-3">
          {examples.map((example, index) => (
            <div
              key={index}
              className="rounded-md border border-blue-200 bg-white p-3"
            >
              <div className="mb-1 font-medium text-blue-900">
                {example.search}
              </div>
              <div className="text-sm text-blue-800">{example.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
