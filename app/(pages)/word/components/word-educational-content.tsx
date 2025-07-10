import { Word } from "@/interfaces/word";
import Link from "next/link";

interface WordEducationalContentProps {
  word: Word;
}

export function WordEducationalContent({ word }: WordEducationalContentProps) {
  const firstLetter = word.word.charAt(0).toUpperCase();

  return (
    <div className="mt-8 grid gap-4">
      <section className="border-l-4 border-blue-500 pl-4">
        <h2 className="mb-3 text-lg font-semibold text-gray-800">
          📚 Contexto Educacional
        </h2>
        <p className="leading-relaxed text-gray-700">
          A palavra <strong>&ldquo;{word.word}&rdquo;</strong> é um exemplo
          fascinante da riqueza linguística do português angolano. Esta
          expressão representa a forma única como a cultura angolana se
          manifesta através da linguagem, preservando tradições e criando pontes
          entre gerações.
        </p>
      </section>

      <section className="rounded-lg bg-gray-50 p-4">
        <h3 className="mb-2 font-semibold text-gray-800">🎯 Uso Educativo</h3>
        <ul className="space-y-2 text-gray-700">
          <li>
            • <strong>Para estudantes:</strong> Compreenda as nuances do
            português angolano
          </li>
          <li>
            • <strong>Para professores:</strong> Recurso autêntico para ensino
            de variações linguísticas
          </li>
          <li>
            • <strong>Para pesquisadores:</strong> Fonte confiável sobre
            vocabulário cultural angolano
          </li>
          <li>
            • <strong>Para tradutores:</strong> Contexto cultural essencial para
            traduções precisas
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="font-semibold text-gray-800">🌍 Importância Cultural</h3>
        <p className="leading-relaxed text-gray-700">
          O português angolano reflete a identidade única de Angola,
          incorporando elementos das línguas nacionais e criando uma variante
          linguística rica em expressividade. Cada palavra carrega consigo
          história, tradição e a alma do povo angolano.
        </p>
      </section>

      <section className="rounded-lg bg-blue-50 p-4">
        <h3 className="mb-2 font-semibold text-blue-800">
          💡 Dica de Aprendizagem
        </h3>
        <p className="text-blue-700">
          Para melhor compreensão, pratique o uso de{" "}
          <strong>&ldquo;{word.word}&rdquo;</strong>
          em diferentes contextos. Explore outras palavras que começam com
          &ldquo;{firstLetter}&rdquo; em nossa{" "}
          <Link
            href={`/category/${firstLetter.toLowerCase()}`}
            className="underline hover:text-blue-900"
          >
            categoria {firstLetter}
          </Link>{" "}
          para expandir seu vocabulário angolano.
        </p>
      </section>

      <section className="border-t pt-4">
        <h3 className="mb-3 font-semibold text-gray-800">
          📖 Recursos Relacionados
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded bg-green-50 p-3">
            <h4 className="font-medium text-green-800">📚 Estudo Guiado</h4>
            <p className="text-sm text-green-700">
              Acesse nossos{" "}
              <Link href="/study-guides" className="underline">
                guias de estudo
              </Link>
              para aprofundar seu conhecimento sobre o português angolano.
            </p>
          </div>
          <div className="rounded bg-purple-50 p-3">
            <h4 className="font-medium text-purple-800">🎲 Quiz Interativo</h4>
            <p className="text-sm text-purple-700">
              Teste seu conhecimento com nossos{" "}
              <Link href="/quiz" className="underline">
                quizzes educativos
              </Link>{" "}
              sobre vocabulário angolano.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-yellow-50 p-4">
        <h3 className="mb-2 font-semibold text-yellow-800">
          🎓 Valor Educacional
        </h3>
        <p className="text-sm text-yellow-700">
          Este dicionário serve como ferramenta educacional essencial para
          compreender a diversidade linguística lusófona. Cada definição foi
          cuidadosamente pesquisada e validada por especialistas em linguística
          angolana.
        </p>
      </section>
    </div>
  );
}
