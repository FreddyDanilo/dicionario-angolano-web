import { CheckCircleIcon } from "lucide-react";

export function ContributionSteps() {
  const steps = [
    {
      number: 1,
      title: "Identifique uma Oportunidade",
      description:
        "Encontre uma palavra que não está no dicionário ou que precisa de melhoria.",
      tips: [
        "Navegue pelas categorias",
        "Use a busca",
        "Observe o uso cotidiano",
      ],
    },
    {
      number: 2,
      title: "Prepare sua Contribuição",
      description: "Organize as informações necessárias para sua sugestão.",
      tips: [
        "Palavra ou expressão",
        "Significado claro",
        "Exemplos de uso",
        "Contexto cultural",
      ],
    },
    {
      number: 3,
      title: "Envie sua Sugestão",
      description: "Use nosso formulário ou entre em contato conosco.",
      tips: ["Formulário na página", "Email de contato", "Redes sociais"],
    },
    {
      number: 4,
      title: "Revisão e Aprovação",
      description: "Nossa equipe revisa e valida sua contribuição.",
      tips: [
        "Verificação linguística",
        "Validação cultural",
        "Aprovação final",
      ],
    },
    {
      number: 5,
      title: "Publicação",
      description: "Sua contribuição é adicionada ao dicionário.",
      tips: [
        "Disponível para todos",
        "Crédito ao contribuidor",
        "Notificação por email",
      ],
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-700">
        Processo de Contribuição
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={step.number} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="mx-auto mt-2 h-6 w-0.5 bg-gray-200"></div>
              )}
            </div>

            <div className="flex-1">
              <h3 className="mb-2 font-semibold text-gray-700">{step.title}</h3>
              <p className="mb-3 text-sm text-gray-600">{step.description}</p>
              <div className="space-y-1">
                {step.tips.map((tip, tipIndex) => (
                  <div
                    key={tipIndex}
                    className="flex items-center gap-2 text-xs text-gray-500"
                  >
                    <CheckCircleIcon size={12} className="text-green-500" />
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
