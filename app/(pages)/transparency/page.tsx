import { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Transparência - Angolino",
  description:
    "Saiba tudo sobre como o Angolino opera, desde os nossos objetivos até as práticas que mantêm a confiança dos nossos usuários. A transparência é uma prioridade para nós.",
  openGraph: {
    url: "https://angolino.freddydanilo.com",
    type: "website",
    title: "Transparência - Angolino",
    siteName: "Angolino",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: [
    "transparência",
    "angolino",
    "angolano",
    "dicionário",
    "confiança",
    "angola",
  ],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TransparencyPage() {
  return (
    <div className={styles.area}>
      <h1 className={styles.title}>Transparência</h1>
      <p className="text">
        No Angolino, acreditamos que a confiança é fundamental para o
        relacionamento com nossos usuários. Por isso, nos esforçamos para ser
        transparentes sobre como operamos, nossas práticas e nossos compromissos
        com a qualidade e a segurança.
      </p>

      <h2 className={styles.title}>1. Nossa Missão</h2>
      <p className="text">
        Nosso objetivo é fornecer uma ferramenta única para ajudar a explorar o
        português angolano e aproximar as pessoas da cultura e língua de Angola.
        Estamos empenhados em oferecer um serviço acessível, confiável e útil
        para estudantes, profissionais e qualquer pessoa interessada em entender
        mais sobre a riqueza linguística de Angola.
      </p>

      <h2 className={styles.title}>2. Compromisso com a Privacidade</h2>
      <p className="text">
        A privacidade dos nossos usuários é uma prioridade. Respeitamos e
        protegemos suas informações pessoais, conforme descrito em nossa
        Política de Privacidade. Estamos comprometidos em adotar medidas
        rigorosas de segurança e em ser claros sobre como coletamos e utilizamos
        os dados.
      </p>

      <h2 className={styles.title}>3. Transparência nas Operações</h2>
      <p className="text">
        O Angolino é operado de forma transparente. Compartilhamos claramente
        nossas práticas de coleta de dados, como são usados e quem tem acesso a
        eles. Trabalhamos constantemente para melhorar nossos processos e
        garantir que todas as operações sejam realizadas de maneira ética e em
        conformidade com as leis e regulamentos.
      </p>

      <h2 className={styles.title}>4. Fontes de Receita</h2>
      <p className="text">
        Para manter a operação do Angolino, utilizamos várias fontes de receita,
        incluindo publicidade, parcerias e outros serviços. Isso nos permite
        continuar oferecendo nosso dicionário e outros recursos de forma
        gratuita para todos os usuários. Garantimos que nossa receita não
        comprometa a experiência ou os interesses dos nossos usuários.
      </p>

      <h2 className={styles.title}>5. Feedback e Melhoria Contínua</h2>
      <p className="text">
        Valorizamos o feedback dos nossos usuários e usamos suas sugestões para
        melhorar continuamente nossos serviços. Estamos sempre abertos a
        sugestões e críticas construtivas, pois acreditamos que isso nos ajuda a
        oferecer a melhor experiência possível.
      </p>

      <h2 className={styles.title}>6. Responsabilidade Social</h2>
      <p className="text">
        O Angolino está comprometido com a responsabilidade social. Além de
        proporcionar um dicionário útil, buscamos apoiar iniciativas culturais,
        educacionais e sociais em Angola. Queremos contribuir para o
        desenvolvimento de nossa comunidade e para a preservação da língua e
        cultura angolana.
      </p>

      <h2 className={styles.title}>7. Contato</h2>
      <p className="text">
        Se você tiver dúvidas sobre nossa operação, práticas ou quiser sugerir
        melhorias, estamos sempre disponíveis para ouvir nossos usuários. Entre
        em contato conosco:
      </p>
      <p className="text">E-mail: freddydanilo2001@gmail.com</p>

      <p className="text">Última atualização: 06 de setembro de 2024</p>
    </div>
  );
}
