import Link from "next/link";
import { Metadata } from "next";
import { ROUTES } from "@/constants/urls";

export const metadata: Metadata = {
  title: "Termos de Uso - Angolino",
  description:
    "Conheça os Termos de Uso do Angolino, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades ao utilizar nossos serviços e saiba mais sobre nossas diretrizes de uso.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}terms-of-use`,
    type: "website",
    title: "Termos de Uso - Angolino",
    siteName: "Angolino",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: ["angolino", "termos de uso", "dicionário", "angolano", "angola"],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}terms-of-use/` },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function TermsOfUsePage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Termos de Uso</h1>
        <p className="font-bold">
          Bem-vindo ao Angolino! Ao utilizar nosso site e aplicativo, você
          concorda com os Termos de Uso descritos abaixo. Caso não concorde com
          qualquer parte destes termos, recomendamos que não utilize nossos
          serviços.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">1. Uso do Serviço</h2>
        <p className="font-bold">
          O Angolino oferece um dicionário exclusivo para explorar o português
          angolano. O uso do serviço deve seguir estas diretrizes:
        </p>
        <ul className="list-inside list-disc pl-4">
          <li className="font-bold">
            Não utilize o serviço para fins ilegais ou não autorizados.
          </li>
          <li className="font-bold">
            Não viole os direitos de propriedade intelectual do Angolino ou de
            terceiros.
          </li>
          <li className="font-bold">
            Não tente acessar sistemas ou informações não autorizadas
            relacionadas ao serviço.
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">2. Propriedade Intelectual</h2>
        <p className="font-bold">
          Todo o conteúdo disponível no Angolino, incluindo textos, gráficos,
          logotipos e imagens, é de propriedade exclusiva do Angolino ou de seus
          licenciadores e está protegido pelas leis de direitos autorais. Você
          não tem permissão para copiar, distribuir, modificar ou criar
          trabalhos derivados sem autorização expressa.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Limitação de Responsabilidade
        </h2>
        <p className="font-bold">
          O Angolino não se responsabiliza por danos diretos, indiretos,
          incidentais ou consequenciais decorrentes do uso ou incapacidade de
          uso do serviço. Utilizar o Angolino é por sua conta e risco.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Modificações no Serviço</h2>
        <p className="font-bold">
          Reservamo-nos o direito de modificar, suspender ou descontinuar o
          serviço, total ou parcialmente, a qualquer momento, sem aviso prévio.
          Também podemos atualizar estes{" "}
          <Link href={ROUTES.terms_of_use} className="underline">
            Termos de Uso
          </Link>{" "}
          periodicamente.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">5. Política de Privacidade</h2>
        <p className="font-bold">
          O uso do Angolino está sujeito à nossa &nbsp;
          <Link href={ROUTES.privacy_policy} className="underline">
            Política de Privacidade
          </Link>
          , que explica como coletamos, utilizamos e protegemos suas informações
          pessoais.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">6. Rescisão</h2>
        <p className="font-bold">
          Podemos suspender ou encerrar seu acesso ao serviço a qualquer
          momento, caso você viole estes Termos de Uso ou qualquer lei
          aplicável.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">7. Contato</h2>
        <p className="font-bold">
          Em caso de dúvidas ou preocupações sobre estes Termos de Uso, entre em
          contato conosco:
        </p>
        <p className="font-bold">E-mail: freddydanilo2001@gmail.com</p>

        <p className="font-bold">Última atualização: 21 de dezembro de 2024</p>
      </div>
    </div>
  );
}
