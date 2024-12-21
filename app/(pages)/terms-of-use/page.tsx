import { Metadata } from "next";
import styles from "./page.module.css";
import { URL as URLS } from "@/contants/urls";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso - Angolino",
  description:
    "Conheça os Termos de Uso do Angolino, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades ao utilizar nossos serviços e saiba mais sobre nossas diretrizes de uso.",
  openGraph: {
    url: "https://angolino.freddydanilo.com",
    type: "website",
    title: "Termos de Uso - Angolino",
    siteName: "Angolino",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: ["angolino", "termos de uso", "dicionário", "angolano", "angola"],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TermsOfUsePage() {
  return (
    <div className={styles.area}>
      <h1 className={styles.title}>Termos de Uso</h1>
      <p className="text">
        Bem-vindo ao Angolino! Ao utilizar nosso site e aplicativo, você
        concorda com os Termos de Uso descritos abaixo. Caso não concorde com
        qualquer parte destes termos, recomendamos que não utilize nossos
        serviços.
      </p>

      <h2 className={styles.title}>1. Uso do Serviço</h2>
      <p className="text">
        O Angolino oferece um dicionário exclusivo para explorar o português
        angolano. O uso do serviço deve seguir estas diretrizes:
      </p>
      <ul style={{ listStylePosition: "inside" }}>
        <li className="text">
          Não utilize o serviço para fins ilegais ou não autorizados.
        </li>
        <li className="text">
          Não viole os direitos de propriedade intelectual do Angolino ou de
          terceiros.
        </li>
        <li className="text">
          Não tente acessar sistemas ou informações não autorizadas relacionadas
          ao serviço.
        </li>
      </ul>

      <h2 className={styles.title}>2. Propriedade Intelectual</h2>
      <p className="text">
        Todo o conteúdo disponível no Angolino, incluindo textos, gráficos,
        logotipos e imagens, é de propriedade exclusiva do Angolino ou de seus
        licenciadores e está protegido pelas leis de direitos autorais. Você não
        tem permissão para copiar, distribuir, modificar ou criar trabalhos
        derivados sem autorização expressa.
      </p>

      <h2 className={styles.title}>3. Limitação de Responsabilidade</h2>
      <p className="text">
        O Angolino não se responsabiliza por danos diretos, indiretos,
        incidentais ou consequenciais decorrentes do uso ou incapacidade de uso
        do serviço. Utilizar o Angolino é por sua conta e risco.
      </p>

      <h2 className={styles.title}>4. Modificações no Serviço</h2>
      <p className="text">
        Reservamo-nos o direito de modificar, suspender ou descontinuar o
        serviço, total ou parcialmente, a qualquer momento, sem aviso prévio.
        Também podemos atualizar estes Termos de Uso periodicamente.
      </p>

      <h2 className={styles.title}>5. Política de Privacidade</h2>
      <p className="text">
        O uso do Angolino está sujeito à nossa &nbsp;
        <Link href={URLS.privacy_policy}>Política de Privacidade</Link>, que
        explica como coletamos, utilizamos e protegemos suas informações
        pessoais.
      </p>

      <h2 className={styles.title}>6. Rescisão</h2>
      <p className="text">
        Podemos suspender ou encerrar seu acesso ao serviço a qualquer momento,
        caso você viole estes Termos de Uso ou qualquer lei aplicável.
      </p>

      <h2 className={styles.title}>7. Contato</h2>
      <p className="text">
        Em caso de dúvidas ou preocupações sobre estes Termos de Uso, entre em
        contato conosco:
      </p>
      <p className="text">E-mail: freddydanilo2001@gmail.com</p>

      <p className="text">Última atualização: 21 de dezembro de 2024</p>
    </div>
  );
}
