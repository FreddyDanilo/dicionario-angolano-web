import { AlertTriangleIcon, InfoIcon, ShieldIcon } from "lucide-react";

export function ContributionGuidelines() {
  const guidelines = [
    {
      type: "do",
      title: "O que fazer",
      icon: InfoIcon,
      color: "blue",
      items: [
        "Verifique se a palavra já existe no dicionário",
        "Forneça significados claros e precisos",
        "Inclua exemplos de uso real",
        "Mencione o contexto cultural quando relevante",
        "Use linguagem respeitosa e apropriada",
        "Cite fontes quando possível",
      ],
    },
    {
      type: "dont",
      title: "O que evitar",
      icon: AlertTriangleIcon,
      color: "red",
      items: [
        "Não envie palavras ofensivas ou inadequadas",
        "Não copie conteúdo protegido por direitos autorais",
        "Não invente significados ou palavras",
        "Não use linguagem preconceituosa",
        "Não envie informações falsas ou imprecisas",
        "Não spam ou contribuições repetitivas",
      ],
    },
    {
      type: "quality",
      title: "Critérios de Qualidade",
      icon: ShieldIcon,
      color: "green",
      items: [
        "Palavra deve ser de uso comum em Angola",
        "Significado deve ser verificável",
        "Exemplos devem ser autênticos",
        "Informação deve ser culturalmente apropriada",
        "Ortografia deve seguir padrões aceitos",
        "Conteúdo deve ser educativo e útil",
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "text-blue-600",
        text: "text-blue-900",
      },
      red: {
        bg: "bg-red-50",
        border: "border-red-200",
        icon: "text-red-600",
        text: "text-red-900",
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        icon: "text-green-600",
        text: "text-green-900",
      },
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-700">
        Diretrizes para Contribuições
      </h2>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        {guidelines.map((guideline, index) => {
          const colors = getColorClasses(guideline.color);

          return (
            <div
              key={index}
              className={`${colors.bg} ${colors.border} rounded-xl border p-4`}
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`h-8 w-8 ${colors.bg} flex items-center justify-center rounded-full`}
                >
                  <guideline.icon size={20} className={colors.icon} />
                </div>
                <h3 className={`font-semibold ${colors.text}`}>
                  {guideline.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {guideline.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className={`text-sm ${colors.text} flex items-start gap-2`}
                  >
                    <span className="mt-1 text-xs">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
        <h4 className="mb-2 font-semibold text-yellow-900">
          📝 Lembrete Importante
        </h4>
        <p className="text-sm text-yellow-800">
          Todas as contribuições passam por um processo de revisão antes de
          serem publicadas. Isso garante a qualidade e precisão do nosso
          dicionário. O processo pode levar de 1 a 5 dias úteis, dependendo da
          complexidade da contribuição.
        </p>
      </div>
    </div>
  );
}
