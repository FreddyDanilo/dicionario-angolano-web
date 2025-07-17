import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";

export const metadata: Metadata = {
  title: "Política de Conteúdo - Dicionário Angolano",
  description:
    "Conheça nossas diretrizes e políticas de conteúdo para o Dicionário Angolano. Saiba como garantimos a qualidade e adequação do nosso conteúdo educacional.",
  openGraph: {
    url: `https://dicionarioangolano.com/content-policy`,
    type: "website",
    title: "Política de Conteúdo - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "política de conteúdo",
    "diretrizes",
    "qualidade",
    "dicionário angolano",
    "conteúdo educacional",
    "moderação",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/content-policy` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ContentPolicyPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: "Política de Conteúdo" }]} />

        <h1 className="text-2xl font-bold text-gray-700">
          Política de Conteúdo
        </h1>

        <div className="grid gap-4 text-gray-700">
          <section>
            <h2 className="mb-4 text-xl font-semibold">
              1. Compromisso com a Qualidade
            </h2>
            <p className="mb-4">
              O Dicionário Angolano está comprometido em fornecer conteúdo
              educacional de alta qualidade sobre o português angolano. Todo o
              nosso conteúdo é revisado e validado por especialistas em
              linguística e cultura angolana.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Verificação da precisão das definições</li>
              <li>Validação cultural e linguística</li>
              <li>Fontes confiáveis e documentadas</li>
              <li>Atualização regular do conteúdo</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              2. Diretrizes de Conteúdo
            </h2>
            <p className="mb-4">
              Nosso conteúdo segue rigorosos padrões educacionais e éticos:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Conteúdo Educacional:</strong> Todos os materiais têm
                propósito educativo e informativo
              </li>
              <li>
                <strong>Precisão Linguística:</strong> Definições baseadas em
                uso real e documentado
              </li>
              <li>
                <strong>Respeito Cultural:</strong> Valorização da diversidade
                cultural angolana
              </li>
              <li>
                <strong>Adequação Familiar:</strong> Conteúdo apropriado para
                todas as idades
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              3. Moderação de Conteúdo
            </h2>
            <p className="mb-4">
              Implementamos um sistema robusto de moderação para garantir a
              qualidade:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Revisão manual de todas as contribuições da comunidade</li>
              <li>Verificação por especialistas em linguística angolana</li>
              <li>Sistema de denúncias para conteúdo inadequado</li>
              <li>Remoção imediata de conteúdo que viola nossas políticas</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">4. Conteúdo Proibido</h2>
            <p className="mb-4">Não permitimos conteúdo que:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Seja ofensivo ou discriminatório</li>
              <li>Contenha informações falsas ou enganosas</li>
              <li>Viole direitos autorais</li>
              <li>Seja inadequado para audiências educacionais</li>
              <li>Promova atividades ilegais</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              5. Contribuições da Comunidade
            </h2>
            <p className="mb-4">
              Valorizamos as contribuições da comunidade, mas todas passam por
              um processo de validação:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Análise por nossa equipe editorial</li>
              <li>Verificação de fontes e contexto cultural</li>
              <li>Adequação às diretrizes educacionais</li>
              <li>Feedback construtivo aos contribuidores</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              6. Transparência e Accountability
            </h2>
            <p className="mb-4">
              Mantemos total transparência sobre nossas práticas:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Publicação regular de relatórios de moderação</li>
              <li>Canal aberto para feedback da comunidade</li>
              <li>Processo de apelação para decisões de moderação</li>
              <li>Atualização periódica das políticas</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              7. Contato e Denúncias
            </h2>
            <p className="mb-4">
              Para reportar conteúdo inadequado ou esclarecer dúvidas:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Use o formulário de contato em{" "}
                <a href="/contact" className="text-blue-600 hover:underline">
                  nossa página de contato
                </a>
              </li>
              <li>
                Utilize o botão &quot;Erro encontrado?&quot; nas páginas de
                palavras
              </li>
              <li>Envie sugestões através do formulário de contribuição</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              8. Atualizações da Política
            </h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir
              mudanças em nossas práticas ou requisitos legais. Todas as
              alterações serão comunicadas aos usuários através de nossos canais
              oficiais.
            </p>
          </section>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Política de Conteúdo - Dicionário Angolano"
        description="Conheça nossas diretrizes e políticas de conteúdo para o Dicionário Angolano"
        url={`https://dicionarioangolano.com/content-policy`}
      />
    </div>
  );
}
