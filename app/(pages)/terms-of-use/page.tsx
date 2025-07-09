import Link from "next/link";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { ROUTES } from "@/constants/urls";

export const metadata: Metadata = {
  title: "Termos de Uso - Dicionário angolano",
  description:
    "Conheça os Termos de Uso do Dicionário angolano, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades ao utilizar nossos serviços e saiba mais sobre nossas diretrizes de uso.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}terms-of-use`,
    type: "website",
    title: "Termos de Uso - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: ["angolino", "termos de uso", "dicionário", "angolano", "angola"],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}terms-of-use` },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function TermsOfUsePage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Termos de Uso" }]} />

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Termos de Uso</h1>
        <p className="text-sm text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          Bem-vindo ao Dicionário angolano! Ao utilizar nosso site e aplicativo,
          você concorda com os Termos de Uso descritos abaixo. Caso não concorde
          com qualquer parte destes termos, recomendamos que não utilize nossos
          serviços.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">1. Uso do Serviço</h2>
        <p>
          O Dicionário angolano oferece um dicionário exclusivo para explorar o
          português angolano.
        </p>
        <p className="font-bold">
          O uso do serviço deve seguir estas diretrizes:
        </p>
        <ul className="list-inside list-disc pl-4">
          <li>Não utilize o serviço para fins ilegais.</li>
          <li>
            Não tente acessar sistemas ou informações não autorizadas
            relacionadas ao serviço.
          </li>
          <li>Respeite os direitos autorais e propriedade intelectual.</li>
          <li>Não publique conteúdo ofensivo ou inadequado.</li>
          <li>Mantenha suas informações de conta seguras.</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">2. Propriedade Intelectual</h2>
        <p>
          A maior parte do conteúdo disponível no Dicionário angolano, incluindo
          textos, gráficos, logotipos e imagens, é de nossa propriedade.
        </p>
        <p>
          Você tem a permissão para copiar, distribuir, modificar ou criar
          trabalhos derivados sem a necessidade de autorização, desde que seja
          para fins educacionais e não comerciais.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Limitação de Responsabilidade
        </h2>
        <p>
          O Dicionário angolano é fornecido &quot;como está&quot;, sem garantias
          de qualquer tipo. Não somos responsáveis por:
        </p>
        <ul className="list-inside list-disc pl-4">
          <li>Erros ou omissões no conteúdo</li>
          <li>Interrupções no serviço</li>
          <li>Danos diretos ou indiretos decorrentes do uso</li>
          <li>Perda de dados ou informações</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Privacidade</h2>
        <p>
          Sua privacidade é importante para nós. Consulte nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-600 hover:underline"
          >
            Política de Privacidade
          </Link>{" "}
          para entender como coletamos, utilizamos e protegemos suas
          informações.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">5. Modificações</h2>
        <p>
          Reservamo-nos o direito de modificar estes termos a qualquer momento.
          As alterações entrarão em vigor imediatamente após a publicação.
          Recomendamos que revise periodicamente estes termos.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">6. Contato</h2>
        <p>
          Para questões relacionadas a estes termos, entre em contato conosco
          através da nossa{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            página de contato
          </Link>
          .
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Termos de Uso - Dicionário angolano"
        description="Conheça os termos de uso do Dicionário angolano"
        url="https://dicionarioangolano.com/terms-of-use"
      />
    </div>
  );
}
