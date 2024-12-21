import { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Política de Privacidade - Angolino",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: "https://angolino.freddydanilo.com",
    type: "website",
    title: "Política de Privacidade - Angolino",
    siteName: "Angolino",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.area}>
      <h1 className={styles.title}>Política de Privacidade</h1>
      <p className="text">
        O Angolino valoriza a privacidade de seus usuários e se compromete a
        proteger as informações pessoais coletadas através de nosso site e
        aplicativo de dicionário. Esta política de privacidade descreve como
        coletamos, utilizamos, armazenamos e protegemos os dados dos usuários.
        Ao utilizar o Angolino, você concorda com os termos descritos nesta
        política.
      </p>

      <h2 className={styles.title}>1. Coleta de Informações</h2>
      <h3 className={styles.subtitle}>
        1.1. Informações fornecidas pelos usuários
      </h3>
      <p className="text">
        Podemos coletar informações pessoais fornecidas diretamente por você,
        como nome, endereço de e-mail ou outras informações necessárias para
        funcionalidades específicas, como criar uma conta ou fornecer feedback.
      </p>
      <h3 className={styles.subtitle}>
        1.2. Informações coletadas automaticamente
      </h3>
      <p className="text">
        Durante o uso do Angolino, podemos coletar automaticamente:
      </p>
      <ul style={{ listStylePosition: "inside" }}>
        <li className="text">
          Dados de uso: tempo de utilização, consultas realizadas no dicionário,
          interações com o conteúdo.
        </li>
        <li className="text">
          Informações do dispositivo: modelo, sistema operacional, endereço IP.
        </li>
        <li className="text">
          Dados de localização aproximada: caso você permita o acesso às
          configurações de localização do dispositivo.
        </li>
      </ul>

      <h2 className={styles.title}>2. Uso das Informações</h2>
      <p className="text">Utilizamos as informações coletadas para:</p>
      <ul style={{ listStylePosition: "inside" }}>
        <li className="text">
          Fornecer e melhorar a funcionalidade do site e do aplicativo Angolino.
        </li>
        <li className="text">
          Personalizar a experiência do usuário com base em suas interações.
        </li>
        <li className="text">
          Enviar notificações importantes, como atualizações, ou materiais
          promocionais, mediante consentimento.
        </li>
        <li className="text">
          Analisar o uso do site e aplicativo para melhorar os conteúdos e
          funcionalidades.
        </li>
      </ul>

      <h2 className={styles.title}>3. Compartilhamento de Informações</h2>
      <p className="text">
        Não vendemos, alugamos ou compartilhamos suas informações pessoais para
        fins comerciais. No entanto, podemos compartilhar dados:
      </p>
      <ul style={{ listStylePosition: "inside" }}>
        <li className="text">
          Com prestadores de serviços que auxiliam na operação do site ou
          aplicativo.
        </li>
        <li className="text">
          Quando exigido por lei ou para responder a solicitações legais.
        </li>
        <li className="text">
          Para proteger os direitos, a propriedade ou a segurança do Angolino e
          de seus usuários.
        </li>
      </ul>

      <h2 className={styles.title}>
        4. Armazenamento e Segurança das Informações
      </h2>
      <p className="text">
        Armazenamos suas informações em servidores seguros e utilizamos medidas
        técnicas e organizacionais adequadas para protegê-las. No entanto,
        nenhuma transmissão de dados pela internet é totalmente segura. Fazemos
        o possível para proteger seus dados, mas não podemos garantir segurança
        absoluta.
      </p>

      <h2 className={styles.title}>5. Cookies e Tecnologias Semelhantes</h2>
      <p className="text">
        O Angolino utiliza cookies e tecnologias semelhantes para melhorar a
        navegação, analisar o uso do site e personalizar o conteúdo. Você pode
        gerenciar ou desativar cookies diretamente nas configurações do seu
        navegador ou dispositivo.
      </p>

      <h2 className={styles.title}>
        6. Alterações a Esta Política de Privacidade
      </h2>
      <p className="text">
        Podemos atualizar esta política periodicamente. Notificaremos os
        usuários sobre mudanças significativas por meio de avisos no site,
        aplicativo ou por e-mail. Recomendamos que você revise esta política
        regularmente para se manter informado.
      </p>

      <h2 className={styles.title}>7. Contato</h2>
      <p className="text">
        Em caso de dúvidas sobre esta política de privacidade ou sobre como
        tratamos seus dados pessoais, entre em contato conosco:
      </p>
      <p className="text">E-mail: freddydanilo2001@gmail.com</p>

      <p className="text">Última atualização: 21 de dezembro de 2024</p>
    </div>
  );
}
