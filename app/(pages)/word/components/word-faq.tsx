import { Word } from "@/interfaces/word";

interface WordFAQProps {
  word: Word;
}

export function WordFAQ({ word }: WordFAQProps) {
  const faqs = [
    {
      question: `O que significa ${word.word}?`,
      answer: `${word.word} é uma palavra do português angolano que significa: ${word.means.join(", ")}. Esta definição reflete o uso específico da palavra na cultura angolana.`,
    },
    {
      question: `Como usar ${word.word} em uma frase?`,
      answer: `A palavra ${word.word} pode ser usada em diversos contextos do português angolano. É importante compreender o contexto cultural para usar corretamente esta expressão.`,
    },
    {
      question: `${word.word} é usado apenas em Angola?`,
      answer: `Embora ${word.word} seja característica do português angolano, algumas expressões angolanas são compreendidas em outros países lusófonos. Este dicionário documenta especificamente o uso angolano.`,
    },
    {
      question: `Qual a origem da palavra ${word.word}?`,
      answer: `A palavra ${word.word} faz parte do rico vocabulário do português angolano, que incorpora elementos das línguas nacionais de Angola e reflete a cultura local única.`,
    },
  ];

  return (
    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-gray-800">
        <span className="text-2xl">❓</span>
        Perguntas Frequentes sobre &ldquo;{word.word}&rdquo;
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details key={index} className="group">
            <summary className="flex cursor-pointer items-center justify-between rounded-2xl bg-gray-50 p-4 transition-colors hover:bg-gray-100">
              <h3 className="font-semibold text-gray-800">{faq.question}</h3>
              <span className="text-gray-500 transition-transform group-open:rotate-180">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </summary>
            <div className="p-4 pt-2">
              <p className="leading-relaxed text-gray-700">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-blue-50 p-4">
        <h3 className="mb-2 font-semibold text-blue-800">💡 Dica de Estudo</h3>
        <p className="text-sm text-blue-700">
          Para melhor compreensão do português angolano, explore outras palavras
          similares e pratique o uso em diferentes contextos. Nosso dicionário
          oferece definições autênticas baseadas no uso real da língua.
        </p>
      </div>
    </section>
  );
}
