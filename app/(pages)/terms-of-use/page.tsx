import Link from "next/link";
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
      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Termos de Uso</h1>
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
          trabalhos derivados sem a necessidade de autorização.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Limitação de Responsabilidade
        </h2>
        <p>
          O Dicionário angolano não se responsabiliza por danos diretos,
          indiretos, incidentais ou consequenciais decorrentes do uso ou
          incapacidade de uso do serviço. Utilizar o Dicionário angolano é por
          sua conta e risco.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Modificações no Serviço</h2>
        <p>
          Reservamo-nos o direito de modificar, suspender ou descontinuar o
          serviço, total ou parcialmente, a qualquer momento, sem aviso prévio.
          Também podemos atualizar estes{" "}
          <Link
            href={ROUTES.terms_of_use}
            className="font-bold hover:underline"
          >
            Termos de Uso
          </Link>{" "}
          periodicamente.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">5. Política de Privacidade</h2>
        <p>
          O uso do Dicionário angolano está sujeito à nossa &nbsp;
          <Link
            href={ROUTES.privacy_policy}
            className="font-bold hover:underline"
          >
            Política de Privacidade
          </Link>
          , que explica como coletamos, utilizamos e protegemos suas informações
          pessoais.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">6. Rescisão</h2>
        <p>
          Podemos suspender ou encerrar seu acesso ao serviço a qualquer
          momento, caso você viole estes{" "}
          <Link
            href={ROUTES.terms_of_use}
            className="font-bold hover:underline"
          >
            Termos de Uso
          </Link>{" "}
          ou qualquer lei aplicável.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">7. Contato</h2>
        <p className="font-bold">
          Em caso de dúvidas ou preocupações sobre estes Termos de Uso, entre em
          contato conosco:
        </p>
        <p>
          <span className="font-bold">E-mail:</span>{" "}
          <Link
            href="mailto:freddydanilo2001@gmail.com"
            className="hover:underline"
          >
            freddydanilo2001@gmail.com
          </Link>
        </p>

        <p>
          <span className="font-bold">Última atualização: </span>
          21 de dezembro de 2024
        </p>
      </div>
    </div>
  );
}
