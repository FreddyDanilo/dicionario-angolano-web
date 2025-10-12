import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { ROUTES } from "@/constants/urls";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Potenciais Violações de Política - Dicionário angolano",
  description:
    "Informações sobre possíveis violações de políticas, como reportar conteúdo inadequado e nosso processo de revisão no Dicionário angolano.",
  openGraph: {
    url: `https://dicionarioangolano.com/potential-policy-violations`,
    type: "website",
    title: "Potenciais Violações de Política - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  alternates: {
    canonical: `https://dicionarioangolano.com/potential-policy-violations`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function PotentialPolicyViolationsPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Potenciais Violações de Política" }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          Potenciais Violações de Política
        </h1>
        <p className="text-sm text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          Esta página fornece informações sobre como identificar e reportar
          possíveis violações das nossas políticas de conteúdo. Nosso objetivo é
          manter um ambiente seguro, respeitoso e educativo para todos os
          usuários.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          1. O que São Violações de Política?
        </h2>
        <p>
          Violações de política são ações que vão contra nossas diretrizes de
          comunidade, termos de uso ou políticas de conteúdo. Isso pode incluir:
        </p>
        <ul className="ml-6 list-disc">
          <li>Exemplos ofensivos ou discriminatórios</li>
          <li>Informações incorretas ou enganosas</li>
          <li>Spam ou conteúdo promocional não autorizado</li>
          <li>Violações de direitos autorais</li>
          <li>Comportamento abusivo ou assédio</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          2. Como Reportar uma Violação
        </h2>
        <p>
          Se você encontrar conteúdo que acredita violar nossas políticas, entre
          em contato através da nossa{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            página de contato
          </Link>
          . Para nos ajudar a avaliar a situação de forma eficiente, por favor:
        </p>
        <ul className="ml-6 list-disc">
          <li>Forneça detalhes específicos sobre a violação</li>
          <li>Inclua links ou capturas de tela relevantes</li>
          <li>Explique qual política ou diretriz está sendo violada</li>
          <li>Forneça contexto adicional se necessário</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Nosso Processo de Revisão
        </h2>
        <p>Quando recebemos uma denúncia, seguimos um processo estruturado:</p>
        <ul className="ml-6 list-disc">
          <li>
            Nossa equipe revisa o conteúdo reportado dentro de 24-48 horas
          </li>
          <li>Avaliamos se houve violação das nossas políticas</li>
          <li>Documentamos evidências e contexto relevante</li>
          <li>Tomamos as medidas apropriadas conforme necessário</li>
        </ul>
        <p>As medidas podem incluir:</p>
        <ul className="ml-6 list-disc">
          <li>Remoção do conteúdo</li>
          <li>Advertência ao usuário</li>
          <li>Suspensão temporária da conta</li>
          <li>Banimento permanente em casos graves</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Processo de Apelação</h2>
        <p>
          Se você acredita que seu conteúdo foi removido por engano, pode apelar
          da decisão através da nossa{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            página de contato
          </Link>
          . Em sua apelação:
        </p>
        <ul className="ml-6 list-disc">
          <li>Explique por que você acredita que a decisão foi incorreta</li>
          <li>Forneça evidências que suportem sua posição</li>
          <li>Inclua referências específicas às nossas políticas</li>
          <li>Mantenha um tom profissional e respeitoso</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">5. Políticas Relacionadas</h2>
        <p>
          Para entender melhor nossas políticas e diretrizes, recomendamos a
          leitura dos seguintes documentos:
        </p>
        <ul className="ml-6 list-disc">
          <li>
            <Link
              href={ROUTES.content_policy}
              className="text-blue-600 hover:underline"
            >
              Política de Conteúdo
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.terms_of_use}
              className="text-blue-600 hover:underline"
            >
              Termos de Uso
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.editorial_guidelines}
              className="text-blue-600 hover:underline"
            >
              Diretrizes Editoriais
            </Link>
          </li>
        </ul>
      </div>

      <SchemaOrg
        type="article"
        title="Potenciais Violações de Política"
        description="Informações sobre possíveis violações de políticas, como reportar conteúdo inadequado e nosso processo de revisão no Dicionário angolano."
        url="https://dicionarioangolano.com/potential-policy-violations"
      />
    </div>
  );
}
