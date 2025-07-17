import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";

export const metadata: Metadata = {
  title: "Diretrizes Editoriais - Dicionário Angolano",
  description:
    "Conheça nossos padrões editoriais e processos de criação de conteúdo para o Dicionário Angolano. Garantimos qualidade e precisão em todo nosso material educativo.",
  openGraph: {
    url: `https://dicionarioangolano.com/editorial-guidelines`,
    type: "website",
    title: "Diretrizes Editoriais - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "diretrizes editoriais",
    "padrões de qualidade",
    "processo editorial",
    "dicionário angolano",
    "conteúdo educacional",
    "linguística",
  ],
  alternates: {
    canonical: `https://dicionarioangolano.com/editorial-guidelines`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function EditorialGuidelinesPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: "Diretrizes Editoriais" }]} />

        <h1 className="text-2xl font-bold text-gray-700">
          Diretrizes Editoriais
        </h1>

        <div className="text-md grid gap-4 text-gray-700">
          <section>
            <h2 className="mb-4 text-xl font-semibold">1. Missão Editorial</h2>
            <p className="mb-4">
              O Dicionário Angolano tem como missão preservar, documentar e
              promover o português angolano através de conteúdo educacional de
              alta qualidade. Nosso trabalho editorial é guiado pelos seguintes
              princípios:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Precisão linguística e cultural</li>
              <li>Inclusão e diversidade</li>
              <li>Acessibilidade educacional</li>
              <li>Rigor científico</li>
              <li>Responsabilidade social</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              2. Processo de Criação de Conteúdo
            </h2>
            <p className="mb-4">
              Cada entrada no dicionário passa por um rigoroso processo
              editorial de múltiplas etapas:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold">Fase 1: Pesquisa e Coleta</h3>
                <p className="text-sm">
                  Identificação de palavras através de literatura angolana, uso
                  cotidiano documentado e contribuições da comunidade.
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold">Fase 2: Verificação</h3>
                <p className="text-sm">
                  Validação da autenticidade e uso real da palavra em contextos
                  angolanos.
                </p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold">Fase 3: Definição</h3>
                <p className="text-sm">
                  Criação de definições precisas e contextualizadas
                  culturalmente.
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-semibold">Fase 4: Exemplificação</h3>
                <p className="text-sm">
                  Desenvolvimento de exemplos práticos de uso da palavra.
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold">Fase 5: Revisão</h3>
                <p className="text-sm">
                  Revisão editorial e validação por especialistas.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              3. Padrões de Qualidade
            </h2>
            <p className="mb-4">
              Mantemos padrões rigorosos para garantir a qualidade do nosso
              conteúdo:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Precisão Linguística:</strong> Todas as definições são
                baseadas em uso real e documentado
              </li>
              <li>
                <strong>Contexto Cultural:</strong> Cada palavra é apresentada
                com seu contexto cultural apropriado
              </li>
              <li>
                <strong>Clareza:</strong> Definições claras e acessíveis para
                diferentes níveis de conhecimento
              </li>
              <li>
                <strong>Atualização:</strong> Revisão regular para manter o
                conteúdo atual e relevante
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              4. Fontes e Referências
            </h2>
            <p className="mb-4">
              Utilizamos uma ampla gama de fontes confiáveis:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Literatura angolana clássica e contemporânea</li>
              <li>Obras de referência linguística</li>
              <li>Documentos históricos e culturais</li>
              <li>Contribuições de especialistas em linguística</li>
              <li>Uso documentado na mídia angolana</li>
              <li>Contribuições validadas da comunidade</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">5. Equipe Editorial</h2>
            <p className="mb-4">
              Nossa equipe é composta por profissionais qualificados:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Linguistas especializados em português angolano</li>
              <li>Especialistas em cultura angolana</li>
              <li>Editores com experiência em conteúdo educacional</li>
              <li>Consultores da comunidade angolana</li>
              <li>Revisores técnicos</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              6. Critérios de Inclusão
            </h2>
            <p className="mb-4">
              Para incluir uma palavra em nosso dicionário, ela deve atender aos
              seguintes critérios:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Ser usada especificamente em Angola ou ter significado
                particular no contexto angolano
              </li>
              <li>Ter uso documentado em fontes confiáveis</li>
              <li>
                Ser culturalmente significativa ou linguisticamente relevante
              </li>
              <li>Não violar nossas políticas de conteúdo</li>
              <li>Contribuir para o entendimento da cultura angolana</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              7. Processo de Revisão
            </h2>
            <p className="mb-4">
              Implementamos um sistema de revisão contínua:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Revisão trimestral de todas as entradas</li>
              <li>Atualização baseada em feedback da comunidade</li>
              <li>Correção imediata de erros reportados</li>
              <li>Expansão de definições conforme necessário</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              8. Inovação e Tecnologia
            </h2>
            <p className="mb-4">
              Utilizamos tecnologia avançada para melhorar nosso processo
              editorial:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Algoritmos de busca inteligente para diferentes grafias</li>
              <li>Sistema de áudio para pronúncia correta</li>
              <li>Ferramentas de análise linguística</li>
              <li>Plataforma colaborativa para contribuições</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              9. Compromisso com a Comunidade
            </h2>
            <p className="mb-4">
              Valorizamos a participação ativa da comunidade:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Canal aberto para sugestões e correções</li>
              <li>Reconhecimento de contribuidores</li>
              <li>Transparência no processo editorial</li>
              <li>Feedback regular sobre contribuições</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              10. Futuro do Projeto
            </h2>
            <p>
              Nosso compromisso é continuar expandindo e aprimorando o
              dicionário, mantendo sempre os mais altos padrões de qualidade e
              relevância cultural. Trabalhamos constantemente para incluir novas
              palavras, atualizar definições e melhorar a experiência dos
              usuários.
            </p>
          </section>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Diretrizes Editoriais - Dicionário Angolano"
        description="Conheça nossos padrões editoriais e processos de criação de conteúdo para o Dicionário Angolano"
        url={`https://dicionarioangolano.com/editorial-guidelines`}
      />
    </div>
  );
}
