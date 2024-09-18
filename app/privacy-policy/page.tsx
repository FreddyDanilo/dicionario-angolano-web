import styles from "./styles.module.css";

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.area}>
      <span className={styles.title}>Política de Privacidade</span>

      <span className="text">
        O Angolino valoriza a privacidade de seus usuários e está comprometido
        em proteger as informações pessoais coletadas através de nosso
        aplicativo de dicionário. Esta Política de Privacidade explica como
        coletamos, utilizamos, armazenamos e protegemos os dados dos usuários.
        Ao utilizar o aplicativo Angolino, você concorda com as práticas
        descritas nesta política.
      </span>

      <span className={styles.title}>1. Coleta de Informações</span>

      <span className="text">
        Podemos coletar informações pessoais que você fornece diretamente ao
        usar o aplicativo, como nome, e-mail ou outras informações de contato
        que podem ser necessárias para funcionalidades específicas, como criação
        de uma conta ou feedback.
      </span>

      <span className={styles.title}>
        1.2 Informações coletadas automaticamente:
      </span>

      <span className="text">
        Durante o uso do aplicativo, podemos coletar automaticamente informações
        como:
      </span>

      <div className={styles.credit}>
        <span className="text">
          Dados de uso (tempo de utilização, consultas feitas no dicionário,
          etc).
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Informações sobre o dispositivo (modelo, sistema operacional, endereço
          IP).
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Dados de localização aproximada (se o usuário permitir o acesso).
        </span>
      </div>

      <span className={styles.title}>2. Uso das Informaçõess</span>

      <span className="text">
        Utilizamos as informações coletadas para os seguintes propósitos:
      </span>

      <div className={styles.credit}>
        <span className="text">
          Fornecer e melhorar o funcionamento do aplicativo Angolino.
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">Personalizar a experiência do usuário.</span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Enviar notificações importantes ou materiais promocionais (quando
          permitido).
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Analisar o uso do aplicativo para otimizar a experiência e o conteúdo.
        </span>
      </div>

      <span className={styles.title}>3. Compartilhamento de Informações</span>

      <span className="text">
        Não vendemos, alugamos ou compartilhamos suas informações pessoais com
        terceiros para fins comerciais. No entanto, podemos compartilhar dados:
      </span>

      <div className={styles.credit}>
        <span className="text">
          Com prestadores de serviços que ajudam a operar o aplicativo (por
          exemplo, serviços de hospedagem de dados).
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Quando exigido por lei ou em resposta a solicitações legais.
        </span>
      </div>

      <div className={styles.credit}>
        <span className="text">
          Para proteger os direitos e a segurança do aplicativo e de seus
          usuários.
        </span>
      </div>

      <span className={styles.title}>
        4. Armazenamento e Segurança das Informações
      </span>

      <span className="text">
        Armazenamos suas informações em servidores seguros e utilizamos medidas
        técnicas e organizacionais adequadas para proteger os dados contra
        acessos não autorizados, perdas ou alterações. No entanto, nenhuma
        transmissão de dados pela internet é totalmente segura, e não podemos
        garantir a segurança absoluta dos dados transmitidos ao nosso
        aplicativo.
      </span>

      <span className={styles.title}>5. Cookies e Tecnologias Similares</span>

      <span className="text">
        O aplicativo Angolino pode utilizar cookies ou tecnologias semelhantes
        para melhorar a navegação, analisar o uso do aplicativo e personalizar o
        conteúdo. Você pode gerenciar as preferências de cookies diretamente nas
        configurações do seu dispositivo.
      </span>

      <span className={styles.title}>
        6. Alterações a Esta Política de Privacidade
      </span>

      <span className="text">
        Reservamo-nos o direito de atualizar esta Política de Privacidade a
        qualquer momento. Notificaremos sobre alterações substanciais por meio
        de atualizações no aplicativo ou por e-mail. Recomendamos que você
        revise periodicamente esta política para estar ciente de quaisquer
        mudanças.
      </span>

      <span className={styles.title}>7. Contato</span>

      <span className="text">
        Se você tiver qualquer dúvida sobre esta Política de Privacidade ou
        sobre como tratamos suas informações, entre em contato conosco através
        do e-mail:
      </span>

      <div className={styles.credit}>
        <span className="subtitle">freddydanilo2001@gmail.com</span>
      </div>

      <div className={styles.credit}>
        <span className="subtitle">
          Última atualização 06 de Setembro de 2024
        </span>
      </div>
    </div>
  );
}
