import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer - Dicionário Angolano",
  description:
    "Leia o disclaimer do Dicionário Angolano para entender as condições de uso, a limitação de responsabilidade e as políticas relacionadas ao conteúdo e serviços oferecidos.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}disclaimer`,
    type: "website",
    title: "Disclaimer - Dicionário Angolano",
    description:
      "Leia o disclaimer do Dicionário Angolano para entender as condições de uso, a limitação de responsabilidade e as políticas relacionadas ao conteúdo e serviços oferecidos.",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "disclaimer",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "limitação de responsabilidade",
    "termos de uso",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}disclaimer` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">Disclaimer</h1>
        <p className="text-sm text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>

        <p className="text-md">
          O Dicionário Angolano é uma plataforma dedicada à preservação e
          promoção do português angolano, com o objetivo de fornecer um recurso
          para a aprendizagem e compreensão das palavras e expressões da cultura
          linguística de Angola.
        </p>

        <p>
          <span className="font-bold">Limitação de Responsabilidade</span>: O
          conteúdo deste site, incluindo as definições de palavras e expressões,
          é fornecido apenas para fins informativos. Embora nos esforcemos para
          garantir a precisão e relevância das informações, não garantimos que o
          conteúdo seja totalmente exato, completo ou atualizado. O uso das
          informações aqui apresentadas é por sua conta e risco.
        </p>

        <p>
          <span className="font-bold">Links para Sites de Terceiros</span>: Este
          site pode conter links para sites externos, que não estão sob o
          controle do Dicionário Angolano. Não nos responsabilizamos pelo
          conteúdo desses sites e fornecemos esses links apenas como uma
          conveniência para os usuários.
        </p>

        <p>
          <span className="font-bold">Uso do Conteúdo</span>: O conteúdo deste
          site, incluindo as palavras e expressões, é protegido por direitos
          autorais. É proibido reproduzir, distribuir ou usar o conteúdo para
          fins comerciais sem permissão prévia.
        </p>

        <p>
          <span className="font-bold">
            Política de Privacidade e Dados Pessoais
          </span>
          : Ao utilizar o Dicionário Angolano, você concorda com nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            target="_blank"
            className="font-bold"
          >
            Política de Privacidade
          </Link>
          , que rege a coleta e uso de dados pessoais. Para mais informações,
          consulte nossa página de{" "}
          <Link
            href={ROUTES.privacy_policy}
            target="_blank"
            className="font-bold"
          >
            Política de Privacidade.
          </Link>
        </p>

        <p>
          <span className="font-bold">Consultas e Resultados</span>: O algoritmo
          de busca e as definições fornecidas no Dicionário Angolano são
          baseados em fontes de dados variadas, incluindo contribuições da
          comunidade e fontes externas. No entanto, as palavras podem ter
          diferentes variantes ou significados regionais e o Dicionário Angolano
          não assume responsabilidade por qualquer interpretação errônea ou uso
          incorreto das palavras.
        </p>

        <p>
          <span className="font-bold">Alterações ao Disclaimer</span>: O
          Dicionário Angolano reserva-se o direito de alterar este disclaimer a
          qualquer momento, e recomenda que os usuários revisem esta página
          periodicamente para se manterem informados sobre as alterações.
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Disclaimer - Dicionário Angolano"
        description="Disclaimer e limitação de responsabilidade do Dicionário Angolano"
        url="https://dicionarioangolano.com/disclaimer"
      />
    </div>
  );
}
