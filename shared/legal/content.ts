import type { LegalDocumentContent, LegalLocale } from "./types";

/**
 * Legal documents shared with the mobile app.
 *
 * Generated from the app's `constants/legal` sources so the website and the app
 * always publish exactly the same text. Do not edit by hand: update the app and
 * regenerate.
 */
export const LEGAL_CONTENT: Record<
  LegalLocale,
  { terms: LegalDocumentContent; privacy: LegalDocumentContent }
> = {
  "pt": {
    "terms": {
      "title": "Termos de Uso",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Estes Termos de Uso constituem o contrato de licença de utilizador final («EULA») entre o utilizador e o desenvolvedor da aplicação «Dicionário Angolano» (a «Aplicação»). Ao descarregar, instalar ou utilizar a Aplicação, o utilizador declara ter lido, compreendido e aceite estes Termos. Se não concordar, deve deixar de utilizar e desinstalar a Aplicação."
        },
        {
          "type": "heading",
          "text": "Em resumo"
        },
        {
          "type": "list",
          "items": [
            "A Aplicação é um dicionário informativo de português de Angola. O conteúdo tem finalidade educativa e não substitui fontes oficiais ou normativas.",
            "A utilização é gratuita. A versão gratuita mostra anúncios, que permitem manter o serviço disponível.",
            "Não é necessário criar conta. Favoritos, histórico e idioma ficam guardados apenas no dispositivo.",
            "Não existem compras, assinaturas ou conteúdos pagos.",
            "Eliminar a Aplicação remove os dados guardados localmente."
          ]
        },
        {
          "type": "heading",
          "text": "1. Identificação e contacto"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação é desenvolvida e operada pelo operador registado na União Europeia (Roménia) identificado no final deste documento (o «Desenvolvedor» ou «Operador»). Contacto oficial de suporte e privacidade: support@dicionarioangolano.com."
        },
        {
          "type": "link",
          "text": "Website oficial",
          "url": "https://dicionarioangolano.com/"
        },
        {
          "type": "heading",
          "text": "2. Aceitação, âmbito e capacidade"
        },
        {
          "type": "paragraph",
          "text": "Estes Termos aplicam-se à instalação e utilização da Aplicação em iOS e Android, independentemente da loja através da qual foi obtida. O utilizador declara ter capacidade legal para celebrar este contrato; se for menor, declara fazê-lo com autorização e supervisão de um responsável legal."
        },
        {
          "type": "heading",
          "text": "3. Descrição do serviço"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação disponibiliza um dicionário de termos do português de Angola, com significados, exemplos, sinónimos, antónimos, rimas e pronúncia áudio quando disponível. O serviço é informativo, não exige registo, não tem contas de utilizador, não permite conteúdo enviado por utilizadores e não inclui compras ou assinaturas."
        },
        {
          "type": "heading",
          "text": "4. Relação com as lojas"
        },
        {
          "type": "paragraph",
          "text": "No caso de iOS, o utilizador reconhece que estes Termos são celebrados apenas entre o utilizador e o Desenvolvedor, e não com a Apple. A Apple não é responsável pela Aplicação nem pelo seu conteúdo, não tem qualquer obrigação de prestar manutenção ou suporte e não é parte em reclamações relacionadas com a Aplicação. A licença de utilização está limitada à utilização da Aplicação em dispositivos Apple que o utilizador possua ou controle, nos termos das Regras de Utilização da App Store."
        },
        {
          "type": "paragraph",
          "text": "A Apple e as suas subsidiárias são terceiros beneficiários destes Termos e podem exigir o seu cumprimento. A Licença de Utilizador Final Padrão da Apple para Aplicações considera-se incorporada nestes Termos; em caso de conflito quanto à utilização da Aplicação, prevalecem estes Termos, sem prejuízo de disposições imperativas da lei aplicável."
        },
        {
          "type": "paragraph",
          "text": "No caso do Google Play, o utilizador reconhece que a Google não é parte nestes Termos e que a obtenção e utilização estão também sujeitas aos Termos de Serviço do Google Play. O suporte, as reclamações e a responsabilidade pela Aplicação são do Desenvolvedor."
        },
        {
          "type": "link",
          "text": "Licença padrão da Apple (EULA)",
          "url": "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
        },
        {
          "type": "link",
          "text": "Termos de Serviço do Google Play",
          "url": "https://play.google.com/intl/pt_PT/about/play-terms/"
        },
        {
          "type": "heading",
          "text": "5. Licença de utilização"
        },
        {
          "type": "paragraph",
          "text": "O Desenvolvedor concede ao utilizador uma licença pessoal, limitada, não exclusiva, não transferível e revogável para instalar e utilizar a Aplicação num dispositivo que o utilizador possua ou controle, exclusivamente para uso pessoal e não comercial. A licença cessa automaticamente em caso de violação destes Termos ou de desinstalação da Aplicação."
        },
        {
          "type": "heading",
          "text": "6. Conteúdo e propriedade intelectual"
        },
        {
          "type": "paragraph",
          "text": "O texto, a organização, os elementos gráficos, os ficheiros áudio, a base de dados e o código da Aplicação são protegidos por direitos de propriedade intelectual do Desenvolvedor ou dos respetivos licenciantes. O utilizador não pode copiar, extrair, redistribuir, vender, sublicenciar ou explorar comercialmente o conteúdo, nem criar produtos derivados, sem autorização escrita prévia."
        },
        {
          "type": "paragraph",
          "text": "As marcas, logótipos e nomes de terceiros pertencem aos respetivos titulares e são utilizados apenas para identificação. As fontes públicas usadas na compilação do dicionário são atribuídas na Aplicação ou no website, quando aplicável."
        },
        {
          "type": "notice",
          "text": "A extração automática do dicionário, dos áudios ou de qualquer base de dados da Aplicação é expressamente proibida."
        },
        {
          "type": "heading",
          "text": "7. Utilização aceitável"
        },
        {
          "type": "paragraph",
          "text": "O utilizador compromete-se a não: (a) fazer engenharia reversa, descompilar ou tentar obter o código-fonte, salvo na medida permitida por lei; (b) contornar mecanismos técnicos de proteção; (c) interferir com o funcionamento da Aplicação ou com os serviços de terceiros que a suportam; (d) utilizar a Aplicação para fins ilícitos; (e) remover avisos de direitos de autor ou de propriedade."
        },
        {
          "type": "heading",
          "text": "8. Anúncios e consentimento"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação é suportada por publicidade fornecida pelo Google AdMob e respetivos parceiros de mediação publicitária (incluindo a Meta Audience Network). Os anúncios podem ser personalizados ou não personalizados, conforme a escolha do utilizador no ecrã de consentimento. O utilizador pode rever ou alterar essa escolha em qualquer momento através de «Privacidade e dados», no menu da Aplicação."
        },
        {
          "type": "paragraph",
          "text": "Recusar a personalização não remove os anúncios: passam a ser apresentados anúncios não personalizados. O Desenvolvedor não controla o conteúdo dos anúncios apresentados pela rede publicitária; a interação com um anúncio é da responsabilidade do anunciante e rege-se pelos termos desse anunciante."
        },
        {
          "type": "heading",
          "text": "9. Disponibilidade e atualizações"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação é fornecida «tal como está». O Desenvolvedor pode alterar, suspender ou descontinuar funcionalidades e pode disponibilizar atualizações através das lojas ou por atualização over-the-air. Algumas atualizações podem ser necessárias para continuar a utilizar a Aplicação e podem exigir uma versão mínima do sistema operativo."
        },
        {
          "type": "heading",
          "text": "10. Isenção de garantias"
        },
        {
          "type": "paragraph",
          "text": "Na máxima extensão permitida pela lei aplicável, a Aplicação é fornecida sem garantias de qualquer tipo, expressas ou implícitas, incluindo garantias de exatidão, adequação a um fim específico ou não violação de direitos. O conteúdo pode conter erros, omissões, regionalismos ou informações desatualizadas e não constitui aconselhamento profissional."
        },
        {
          "type": "heading",
          "text": "11. Limitação de responsabilidade"
        },
        {
          "type": "paragraph",
          "text": "Na máxima extensão permitida pela lei aplicável, o Desenvolvedor não é responsável por danos indiretos, incidentais, especiais ou consequenciais, nem por lucros cessantes, resultantes da utilização ou da impossibilidade de utilizar a Aplicação."
        },
        {
          "type": "paragraph",
          "text": "Nada nestes Termos exclui ou limita a responsabilidade por dolo, negligência grave, morte ou dano pessoal, nem os direitos imperativos do consumidor previstos na lei do país de residência do utilizador."
        },
        {
          "type": "heading",
          "text": "12. Indemnização"
        },
        {
          "type": "paragraph",
          "text": "O utilizador indemniza o Desenvolvedor por danos decorrentes de utilização da Aplicação em violação destes Termos ou de direitos de terceiros, na medida permitida pela lei aplicável."
        },
        {
          "type": "heading",
          "text": "13. Menores"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação não é dirigida a menores de 13 anos. Se o utilizador for menor, deve utilizar a Aplicação com a supervisão de um responsável legal, que responde pela aceitação destes Termos."
        },
        {
          "type": "heading",
          "text": "14. Rescisão e suspensão"
        },
        {
          "type": "paragraph",
          "text": "O Desenvolvedor pode suspender ou terminar o acesso à Aplicação em caso de violação destes Termos, sem prejuízo de outras medidas. O utilizador pode cessar a utilização em qualquer momento desinstalando a Aplicação. As secções sobre propriedade intelectual, isenção de garantias, responsabilidade e lei aplicável sobrevivem à rescisão."
        },
        {
          "type": "heading",
          "text": "15. Alterações aos Termos"
        },
        {
          "type": "paragraph",
          "text": "O Desenvolvedor pode atualizar estes Termos. Quando a alteração for material, o utilizador será informado na Aplicação e será pedida nova aceitação no arranque seguinte. A data da última atualização é apresentada no início do documento e a versão em vigor substitui as anteriores."
        },
        {
          "type": "heading",
          "text": "16. Lei aplicável, foro e resolução de litígios"
        },
        {
          "type": "paragraph",
          "text": "Estes Termos regem-se pela lei da Roménia (sede do Operador na União Europeia), sem prejuízo das normas imperativas de proteção do consumidor aplicáveis no país de residência do utilizador, designadamente em Angola e no Espaço Económico Europeu. Antes de qualquer via judicial, o utilizador deve contactar o Operador em support@dicionarioangolano.com para tentar uma resolução amigável."
        },
        {
          "type": "paragraph",
          "text": "Os consumidores residentes na União Europeia podem igualmente recorrer à Resolução Alternativa de Litígios (SAL) da Autoridade Nacional de Proteção do Consumidor da Roménia (ANPC) ou às entidades de resolução alternativa de litígios do seu país de residência."
        },
        {
          "type": "link",
          "text": "ANPC — Resolução Alternativa de Litígios (SAL)",
          "url": "https://anpc.ro/ce-este-sal/"
        },
        {
          "type": "heading",
          "text": "17. Disposições gerais"
        },
        {
          "type": "paragraph",
          "text": "Se qualquer disposição for considerada inválida, as restantes mantêm-se em vigor. Estes Termos constituem o acordo integral entre as partes quanto à Aplicação, substituindo acordos anteriores. A tolerância de um incumprimento não constitui renúncia. O Desenvolvedor pode ceder estes Termos; o utilizador não pode ceder a sua posição sem consentimento. Nenhuma parte é responsável por incumprimentos devidos a força maior."
        },
        {
          "type": "heading",
          "text": "18. Idioma prevalecente"
        },
        {
          "type": "paragraph",
          "text": "Estes Termos são redigidos em português. As traduções, incluindo a versão inglesa disponível na Aplicação, são fornecidas para conveniência; em caso de divergência, prevalece a versão portuguesa."
        },
        {
          "type": "heading",
          "text": "19. Contacto e suporte"
        },
        {
          "type": "paragraph",
          "text": "O suporte da Aplicação é prestado pelo Operador. Para questões sobre estes Termos, escreva para support@dicionarioangolano.com."
        },
        {
          "type": "heading",
          "text": "20. Versão e histórico"
        },
        {
          "type": "paragraph",
          "text": "Versão atual: 26 de dezembro de 2026. As versões anteriores estão disponíveis no website ou mediante pedido, e o histórico de alterações é mantido pelo Operador."
        }
      ]
    },
    "privacy": {
      "title": "Política de Privacidade",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Esta Política de Privacidade explica como a aplicação «Dicionário Angolano» trata os dados pessoais dos utilizadores. Ao utilizar a Aplicação, o utilizador declara ter lido esta Política."
        },
        {
          "type": "heading",
          "text": "1. Responsável pelo tratamento e contacto"
        },
        {
          "type": "paragraph",
          "text": "O responsável pelo tratamento é o operador registado na União Europeia (Roménia) identificado no final desta Política. Contacto oficial para questões de privacidade e exercício de direitos: support@dicionarioangolano.com."
        },
        {
          "type": "heading",
          "text": "2. Âmbito e definições"
        },
        {
          "type": "paragraph",
          "text": "Esta Política aplica-se ao tratamento efetuado através da Aplicação em iOS e Android. «Dados pessoais» são informações relativas a uma pessoa singular identificada ou identificável. «Tratamento» é qualquer operação efetuada sobre dados pessoais. A Política é redigida em português; as traduções são de conveniência e prevalece a versão portuguesa em caso de divergência."
        },
        {
          "type": "heading",
          "text": "3. Dados tratados, finalidades e bases legais"
        },
        {
          "type": "list",
          "items": [
            "Favoritos, histórico de palavras e idioma - finalidade: funcionamento da Aplicação; base legal: execução do serviço; guardados apenas no dispositivo.",
            "Aceitação dos documentos legais (datas, versão da app e momento) - finalidade: cumprimento legal e prova de consentimento; base legal: obrigação legal e interesse legítimo; guardado apenas no dispositivo.",
            "Eventos de utilização (abertura da app, ecrãs, palavras consultadas, termos de pesquisa, favoritos, partilhas, idioma) - finalidade: análise de uso e melhoria do conteúdo; base legal: consentimento; destinatário: Google Firebase Analytics.",
            "Identificadores (ID de publicidade/IDFA, ID de instalação) e dados técnicos (modelo, sistema, idioma) - finalidade: publicidade e analytics; base legal: consentimento; destinatários: Google AdMob, Meta Audience Network e Firebase.",
            "Dados de anúncios (impressões, cliques, receita) - finalidade: entrega e medição de publicidade; base legal: consentimento; destinatário: Google e parceiros de mediação (incluindo Meta Audience Network).",
            "Dados técnicos de atualização (versão, plataforma, IP, ID de instalação) - finalidade: entrega de atualizações over-the-air; base legal: execução do serviço; destinatário: Expo (EAS).",
            "Erros capturados pela Aplicação (mensagem e contexto) - finalidade: estabilidade e correção de defeitos; base legal: interesse legítimo; destinatário: Firebase Analytics."
          ]
        },
        {
          "type": "paragraph",
          "text": "Não tratamos dados de localização precisa, contactos, fotos, microfone, câmara, saúde, dados financeiros nem conteúdo enviado pelo utilizador, e não existem contas nem autenticação."
        },
        {
          "type": "heading",
          "text": "4. Dados guardados apenas no dispositivo"
        },
        {
          "type": "paragraph",
          "text": "Favoritos, histórico, idioma e a aceitação destes documentos são guardados localmente no dispositivo, em armazenamento da aplicação (MMKV/AsyncStorage). Estes dados não são enviados para servidores do Desenvolvedor, não são cifrados pelo sistema de armazenamento e são eliminados quando a Aplicação é desinstalada."
        },
        {
          "type": "heading",
          "text": "5. Analytics"
        },
        {
          "type": "paragraph",
          "text": "Utilizamos o Firebase Analytics (Google) para compreender como a Aplicação é utilizada e melhorar o conteúdo. A recolha está desativada por omissão e só é ativada depois de o utilizador consentir; pode ser desligada em qualquer momento em «Privacidade e dados». A recusa mantém a recolha desligada."
        },
        {
          "type": "paragraph",
          "text": "Os eventos incluem abertura da aplicação, ecrãs visitados, palavras abertas, termos de pesquisa, favoritos, partilhas, reprodução de áudio, abertura de notificações, erros e interações com anúncios. O Google retém os dados de eventos por um período padrão de 14 meses, configurado na conta Firebase do Desenvolvedor."
        },
        {
          "type": "heading",
          "text": "6. Publicidade e personalização"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação mostra anúncios através do Google AdMob e dos seus parceiros de mediação publicitária, incluindo a Meta Audience Network (Meta Platforms, Inc. / Meta Platforms Ireland Limited). Antes de qualquer pedido de anúncio, é apresentado o formulário de consentimento do Google (UMP). No iOS, pode também ser pedida autorização para rastreio (App Tracking Transparency — ATT), cujo estado é transmitido à Meta Audience Network para que os anúncios possam ser personalizados apenas quando autorizados."
        },
        {
          "type": "list",
          "items": [
            "Com consentimento: os anúncios podem ser personalizados com base no identificador de publicidade.",
            "Sem consentimento: são pedidos anúncios não personalizados e o identificador não é usado para personalização.",
            "O utilizador pode rever ou retirar o consentimento em «Privacidade e dados», no menu da Aplicação.",
            "Os parceiros publicitários do Google podem receber dados técnicos e identificadores para entrega e medição de anúncios."
          ]
        },
        {
          "type": "link",
          "text": "Como o Google utiliza dados em publicidade",
          "url": "https://policies.google.com/technologies/ads"
        },
        {
          "type": "heading",
          "text": "7. Notificações"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação pode agendar notificações locais com palavras do dicionário. As notificações são geradas no dispositivo, não passam por servidores do Desenvolvedor e podem ser desativadas nas definições do sistema ou no ecrã de notificações da Aplicação."
        },
        {
          "type": "heading",
          "text": "8. Atualizações e verificações técnicas"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação usa o Expo Updates para receber atualizações over-the-air, enviando para servidores da Expo (EAS) dados técnicos como versão da aplicação, plataforma, identificador de instalação e endereço IP. Para verificar a conectividade real antes de pedir anúncios, a Aplicação pode ainda efetuar pedidos técnicos (HTTP HEAD) a domínios de diagnóstico da Google, Cloudflare e Apple, expondo o endereço IP a esses prestadores. A obtenção e as atualizações através das lojas são também sujeitas às políticas da Apple e da Google."
        },
        {
          "type": "heading",
          "text": "9. Partilha e subprocessadores"
        },
        {
          "type": "paragraph",
          "text": "Não vendemos dados pessoais. Partilhamos dados apenas com os prestadores necessários ao funcionamento da Aplicação, que atuam como subprocessadores ou responsáveis independentes nos termos das suas próprias políticas:"
        },
        {
          "type": "list",
          "items": [
            "Google (AdMob, Firebase Analytics), para publicidade, verificação de conectividade e estatísticas de utilização.",
            "Meta Platforms (Meta Audience Network), enquanto parceiro de mediação publicitária via Google AdMob.",
            "Cloudflare, para pedidos técnicos de verificação de conectividade (apenas endereço IP).",
            "Expo (EAS Update), para entrega de atualizações over-the-air.",
            "Apple e Google, enquanto lojas de aplicações, verificação de conectividade, distribuição, atualizações e relatórios agregados."
          ]
        },
        {
          "type": "link",
          "text": "Política de Privacidade do Google",
          "url": "https://policies.google.com/privacy"
        },
        {
          "type": "link",
          "text": "Política de Privacidade da Meta (Audience Network)",
          "url": "https://www.facebook.com/privacy/policy/"
        },
        {
          "type": "link",
          "text": "Política de Privacidade da Cloudflare",
          "url": "https://www.cloudflare.com/privacypolicy/"
        },
        {
          "type": "link",
          "text": "Privacidade na Apple",
          "url": "https://www.apple.com/legal/privacy/"
        },
        {
          "type": "heading",
          "text": "10. Transferências internacionais"
        },
        {
          "type": "paragraph",
          "text": "Os prestadores indicados podem tratar dados fora de Angola, incluindo nos Estados Unidos e na União Europeia. Essas transferências são suportadas por garantias contratuais adequadas dos prestadores, como as Cláusulas Contratuais-Tipo da Comissão Europeia e, quando aplicável, o EU-U.S. Data Privacy Framework."
        },
        {
          "type": "heading",
          "text": "11. Retenção"
        },
        {
          "type": "list",
          "items": [
            "Favoritos, histórico, idioma e aceitação legal: até à eliminação pelo utilizador ou à desinstalação.",
            "Eventos de analytics: 14 meses (retenção configurada no Firebase).",
            "Dados de publicidade: segundo as políticas de retenção do Google.",
            "Dados técnicos de atualização: pelo período necessário à entrega da atualização, segundo a Expo."
          ]
        },
        {
          "type": "heading",
          "text": "12. Segurança"
        },
        {
          "type": "paragraph",
          "text": "Adotamos medidas técnicas e organizacionais adequadas para proteger os dados. Os dados guardados localmente não são cifrados pelo armazenamento da aplicação, pelo que se recomenda a proteção do dispositivo por código de acesso. Nenhuma transmissão pela internet é totalmente segura, pelo que não é possível garantir segurança absoluta."
        },
        {
          "type": "heading",
          "text": "13. Direitos do titular"
        },
        {
          "type": "paragraph",
          "text": "Nos termos do RGPD, do UK GDPR, da Lei angolana nº 22/11 e, quando aplicável, da LGPD e das leis estaduais norte-americanas, o utilizador pode solicitar acesso, retificação, eliminação, limitação, portabilidade ou oposição ao tratamento, bem como retirar o consentimento a qualquer momento, sem afetar a licitude do tratamento já realizado."
        },
        {
          "type": "list",
          "items": [
            "Para exercer direitos, escreva para support@dicionarioangolano.com; respondemos no prazo de 30 dias.",
            "Para revogar o consentimento de anúncios, use «Privacidade e dados» na Aplicação.",
            "Para apagar os dados locais, elimine os itens no histórico/favoritos ou desinstale a Aplicação.",
            "Pode apresentar reclamação à Autoridade Nacional de Supervisão do Tratamento de Dados Pessoais da Roménia (ANSPDCP — dataprotection.ro), à Agência de Proteção de Dados de Angola (APD — apd.ao) ou à autoridade de controlo do seu país."
          ]
        },
        {
          "type": "link",
          "text": "ANSPDCP — Autoridade de Proteção de Dados da Roménia",
          "url": "https://www.dataprotection.ro/"
        },
        {
          "type": "link",
          "text": "Agência de Proteção de Dados de Angola",
          "url": "https://www.apd.ao/"
        },
        {
          "type": "heading",
          "text": "14. Menores"
        },
        {
          "type": "paragraph",
          "text": "A Aplicação não é dirigida a menores de 13 anos e não recolhe intencionalmente dados de menores. Não é solicitado tratamento para publicidade dirigida a crianças. Se um responsável legal considerar que um menor forneceu dados, pode contactar-nos para eliminação."
        },
        {
          "type": "heading",
          "text": "15. Não venda e não partilha"
        },
        {
          "type": "paragraph",
          "text": "Não vendemos dados pessoais. A publicidade personalizada pode ser considerada «partilha» ao abrigo de algumas leis estaduais norte-americanas; o utilizador pode optar por anúncios não personalizados em «Privacidade e dados», o que impede essa partilha para personalização."
        },
        {
          "type": "heading",
          "text": "16. Decisões automatizadas"
        },
        {
          "type": "paragraph",
          "text": "Não são tomadas decisões com efeitos jurídicos ou significativos exclusivamente com base em tratamento automatizado, incluindo definição de perfis."
        },
        {
          "type": "heading",
          "text": "17. Alterações, versão e contacto"
        },
        {
          "type": "paragraph",
          "text": "Esta Política pode ser atualizada para refletir alterações na Aplicação, nos prestadores utilizados ou na lei aplicável. Alterações materiais serão comunicadas na Aplicação e, sempre que exigido por lei, voltaremos a solicitar o seu consentimento. A data da última atualização é apresentada no início do documento."
        },
        {
          "type": "paragraph",
          "text": "Versão atual: 26 de dezembro de 2026. Para questões sobre esta Política, escreva para support@dicionarioangolano.com."
        }
      ]
    }
  },
  "en": {
    "terms": {
      "title": "Terms of Use",
      "blocks": [
        {
          "type": "paragraph",
          "text": "These Terms of Use form the end user licence agreement (\"EULA\") between you and the developer of the \"Dicionário Angolano\" application (the \"App\"). By downloading, installing or using the App you confirm that you have read, understood and accepted these Terms. If you do not agree, you must stop using and uninstall the App."
        },
        {
          "type": "heading",
          "text": "In short"
        },
        {
          "type": "list",
          "items": [
            "The App is an informative dictionary of Angolan Portuguese. Its content is educational and does not replace official or normative sources.",
            "Usage is free. The free version shows ads, which keep the service available.",
            "No account is required. Favourites, history and language stay on your device.",
            "There are no purchases, subscriptions or paid content.",
            "Uninstalling the App removes the data stored locally."
          ]
        },
        {
          "type": "heading",
          "text": "1. Identification and contact"
        },
        {
          "type": "paragraph",
          "text": "The App is developed and operated by the European Union (Romania) registered operator identified at the bottom of this document (the \"Developer\" or \"Operator\"). Official support and privacy contact: support@dicionarioangolano.com."
        },
        {
          "type": "link",
          "text": "Official website",
          "url": "https://dicionarioangolano.com/"
        },
        {
          "type": "heading",
          "text": "2. Acceptance, scope and capacity"
        },
        {
          "type": "paragraph",
          "text": "These Terms apply to the installation and use of the App on iOS and Android, regardless of the store through which it was obtained. You confirm that you have the legal capacity to enter into this contract; if you are a minor, you confirm that you do so with the authorisation and supervision of a legal guardian."
        },
        {
          "type": "heading",
          "text": "3. Service description"
        },
        {
          "type": "paragraph",
          "text": "The App provides a dictionary of Angolan Portuguese terms with meanings, examples, synonyms, antonyms, rhymes and audio pronunciation when available. The service is informative, requires no registration, has no user accounts, does not allow user-submitted content and includes no purchases or subscriptions."
        },
        {
          "type": "heading",
          "text": "4. Relationship with the stores"
        },
        {
          "type": "paragraph",
          "text": "On iOS, you acknowledge that these Terms are concluded only between you and the Developer, and not with Apple. Apple is not responsible for the App or its content, has no obligation to provide maintenance or support and is not a party to any claims relating to the App. The licence is limited to using the App on Apple-branded devices that you own or control, under the App Store Terms of Use."
        },
        {
          "type": "paragraph",
          "text": "Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them. Apple's Standard End User License Agreement for Applications is deemed incorporated into these Terms; if these Terms conflict with that standard licence regarding your use of the App, these Terms prevail, without prejudice to mandatory provisions of applicable law."
        },
        {
          "type": "paragraph",
          "text": "On Google Play, you acknowledge that Google is not a party to these Terms and that obtaining and using the App is also subject to the Google Play Terms of Service. Support, complaints and responsibility for the App rest with the Developer."
        },
        {
          "type": "link",
          "text": "Apple standard EULA",
          "url": "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
        },
        {
          "type": "link",
          "text": "Google Play Terms of Service",
          "url": "https://play.google.com/intl/en/about/play-terms/"
        },
        {
          "type": "heading",
          "text": "5. Licence to use"
        },
        {
          "type": "paragraph",
          "text": "The Developer grants you a personal, limited, non-exclusive, non-transferable and revocable licence to install and use the App on a device you own or control, for personal and non-commercial use only. The licence terminates automatically if you breach these Terms or uninstall the App."
        },
        {
          "type": "heading",
          "text": "6. Content and intellectual property"
        },
        {
          "type": "paragraph",
          "text": "The text, organisation, graphic elements, audio files, database and code of the App are protected by intellectual property rights held by the Developer or its licensors. You may not copy, extract, redistribute, sell, sublicense or commercially exploit the content, nor create derivative products, without prior written permission."
        },
        {
          "type": "paragraph",
          "text": "Third-party trademarks, logos and names belong to their respective owners and are used for identification only. Public sources used to compile the dictionary are credited in the App or on the website where applicable."
        },
        {
          "type": "notice",
          "text": "Automated extraction of the dictionary, the audio files or any database from the App is expressly prohibited."
        },
        {
          "type": "heading",
          "text": "7. Acceptable use"
        },
        {
          "type": "paragraph",
          "text": "You agree not to: (a) reverse engineer, decompile or attempt to obtain the source code, except to the extent permitted by law; (b) bypass technical protection measures; (c) interfere with the App or with the third-party services that support it; (d) use the App for unlawful purposes; (e) remove copyright or proprietary notices."
        },
        {
          "type": "heading",
          "text": "8. Ads and consent"
        },
        {
          "type": "paragraph",
          "text": "The App is supported by advertising provided by Google AdMob and its mediation partners (including Meta Audience Network). Ads may be personalised or non-personalised, depending on your choice in the consent screen. You can review or change that choice at any time through \"Privacy and data\" in the App menu."
        },
        {
          "type": "paragraph",
          "text": "Declining personalisation does not remove ads: non-personalised ads are shown instead. The Developer does not control the content of the ads shown by the advertising network; interacting with an ad is your responsibility and is governed by that advertiser's terms."
        },
        {
          "type": "heading",
          "text": "9. Availability and updates"
        },
        {
          "type": "paragraph",
          "text": "The App is provided \"as is\". The Developer may change, suspend or discontinue features and may ship updates through the stores or over the air. Some updates may be required to keep using the App and may require a minimum operating system version."
        },
        {
          "type": "heading",
          "text": "10. Disclaimer of warranties"
        },
        {
          "type": "paragraph",
          "text": "To the maximum extent permitted by applicable law, the App is provided without warranties of any kind, express or implied, including accuracy, fitness for a particular purpose or non-infringement. The content may contain errors, omissions, regionalisms or outdated information and does not constitute professional advice."
        },
        {
          "type": "heading",
          "text": "11. Limitation of liability"
        },
        {
          "type": "paragraph",
          "text": "To the maximum extent permitted by applicable law, the Developer is not liable for indirect, incidental, special or consequential damages, or for lost profits, arising from the use of or inability to use the App."
        },
        {
          "type": "paragraph",
          "text": "Nothing in these Terms excludes or limits liability for wilful misconduct, gross negligence, death or personal injury, nor any mandatory consumer rights under the law of your country of residence."
        },
        {
          "type": "heading",
          "text": "12. Indemnity"
        },
        {
          "type": "paragraph",
          "text": "You indemnify the Developer for damages arising from your use of the App in breach of these Terms or of third-party rights, to the extent permitted by applicable law."
        },
        {
          "type": "heading",
          "text": "13. Minors"
        },
        {
          "type": "paragraph",
          "text": "The App is not directed at children under 13. If you are a minor, use the App with the supervision of a legal guardian, who is responsible for accepting these Terms."
        },
        {
          "type": "heading",
          "text": "14. Termination and suspension"
        },
        {
          "type": "paragraph",
          "text": "The Developer may suspend or terminate access to the App if you breach these Terms, without prejudice to other remedies. You may stop using the App at any time by uninstalling it. The sections on intellectual property, disclaimers, liability and governing law survive termination."
        },
        {
          "type": "heading",
          "text": "15. Changes to these Terms"
        },
        {
          "type": "paragraph",
          "text": "The Developer may update these Terms. When a change is material, you will be informed in the App and asked to accept the new version on the next launch. The last update date is shown at the top of the document and the current version replaces previous ones."
        },
        {
          "type": "heading",
          "text": "16. Governing law, jurisdiction and disputes"
        },
        {
          "type": "paragraph",
          "text": "These Terms are governed by the laws of Romania (where the Operator is established in the European Union), without prejudice to mandatory consumer protection laws in your country of residence, including Angola and the European Economic Area. Before any court action, please contact the Operator at support@dicionarioangolano.com to try to resolve the matter amicably."
        },
        {
          "type": "paragraph",
          "text": "Consumers residing in the European Union may also use the Alternative Dispute Resolution (SAL) procedure of Romania's National Authority for Consumer Protection (ANPC) or the alternative dispute resolution bodies in their country of residence."
        },
        {
          "type": "link",
          "text": "ANPC — Alternative Dispute Resolution (SAL)",
          "url": "https://anpc.ro/ce-este-sal/"
        },
        {
          "type": "heading",
          "text": "17. General provisions"
        },
        {
          "type": "paragraph",
          "text": "If any provision is held invalid, the remaining provisions stay in force. These Terms are the entire agreement between the parties regarding the App and replace prior agreements. A failure to enforce a breach is not a waiver. The Developer may assign these Terms; you may not assign your position without consent. Neither party is liable for failures caused by force majeure."
        },
        {
          "type": "heading",
          "text": "18. Prevailing language"
        },
        {
          "type": "paragraph",
          "text": "These Terms are drafted in Portuguese. Translations, including this English version available in the App, are provided for convenience; in case of divergence, the Portuguese version prevails."
        },
        {
          "type": "heading",
          "text": "19. Contact and support"
        },
        {
          "type": "paragraph",
          "text": "Support for the App is provided by the Operator. For questions about these Terms, write to support@dicionarioangolano.com."
        },
        {
          "type": "heading",
          "text": "20. Version and history"
        },
        {
          "type": "paragraph",
          "text": "Current version: 26 December 2026. Previous versions are available on the website or on request, and the change history is kept by the Operator."
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy",
      "blocks": [
        {
          "type": "paragraph",
          "text": "This Privacy Policy explains how the \"Dicionário Angolano\" application processes personal data. By using the App you confirm that you have read this Policy."
        },
        {
          "type": "heading",
          "text": "1. Data controller and contact"
        },
        {
          "type": "paragraph",
          "text": "The data controller is the European Union (Romania) registered operator identified at the bottom of this Policy. Official privacy contact and rights requests: support@dicionarioangolano.com."
        },
        {
          "type": "heading",
          "text": "2. Scope and definitions"
        },
        {
          "type": "paragraph",
          "text": "This Policy applies to processing carried out through the App on iOS and Android. \"Personal data\" means information relating to an identified or identifiable natural person. \"Processing\" means any operation performed on personal data. The Policy is drafted in Portuguese; translations are for convenience and the Portuguese version prevails in case of divergence."
        },
        {
          "type": "heading",
          "text": "3. Data processed, purposes and legal bases"
        },
        {
          "type": "list",
          "items": [
            "Favourites, word history and language - purpose: running the App; legal basis: performance of the service; stored only on the device.",
            "Legal acceptance record (document dates, app version and time) - purpose: legal compliance and proof of consent; legal basis: legal obligation and legitimate interest; stored only on the device.",
            "Usage events (app open, screens, words viewed, search terms, favourites, shares, language) - purpose: usage analysis and content improvement; legal basis: consent; recipient: Google Firebase Analytics.",
            "Identifiers (advertising ID/IDFA, installation ID) and technical data (model, OS, language) - purpose: advertising and analytics; legal basis: consent; recipients: Google AdMob, Meta Audience Network and Firebase.",
            "Ad data (impressions, clicks, revenue) - purpose: ad delivery and measurement; legal basis: consent; recipient: Google and mediation partners (including Meta Audience Network).",
            "Update technical data (version, platform, IP, installation ID) - purpose: over-the-air updates; legal basis: performance of the service; recipient: Expo (EAS).",
            "Errors captured by the App (message and context) - purpose: stability and defect fixing; legal basis: legitimate interest; recipient: Firebase Analytics."
          ]
        },
        {
          "type": "paragraph",
          "text": "We do not process precise location, contacts, photos, microphone, camera, health or financial data, nor user-submitted content, and there are no accounts or authentication."
        },
        {
          "type": "heading",
          "text": "4. Data stored only on the device"
        },
        {
          "type": "paragraph",
          "text": "Favourites, history, language and your acceptance of these documents are stored locally in app storage (MMKV/AsyncStorage). This data is not sent to the Developer's servers, is not encrypted by the storage layer and is deleted when the App is uninstalled."
        },
        {
          "type": "heading",
          "text": "5. Analytics"
        },
        {
          "type": "paragraph",
          "text": "We use Firebase Analytics (Google) to understand how the App is used and to improve the content. Collection is disabled by default and is only enabled after you consent; you can turn it off at any time in \"Privacy and data\". Declining keeps collection off."
        },
        {
          "type": "paragraph",
          "text": "Events include app open, screens visited, words opened, search terms, favourites, shares, audio playback, notification opens, errors and ad interactions. Google retains event data for a default period of 14 months, configured in the Developer's Firebase account."
        },
        {
          "type": "heading",
          "text": "6. Ads and personalisation"
        },
        {
          "type": "paragraph",
          "text": "The App shows ads via Google AdMob and its mediation partners, including Meta Audience Network (Meta Platforms, Inc. / Meta Platforms Ireland Limited). Before any ad request, Google's consent form (UMP) is presented. On iOS, you may also be asked for tracking permission (App Tracking Transparency — ATT), whose status is passed to Meta Audience Network so ads are personalised only when authorised."
        },
        {
          "type": "list",
          "items": [
            "With consent: ads may be personalised using the advertising identifier.",
            "Without consent: non-personalised ads are requested and the identifier is not used for personalisation.",
            "You can review or withdraw consent in \"Privacy and data\" in the App menu.",
            "Google's advertising partners may receive technical data and identifiers for ad delivery and measurement."
          ]
        },
        {
          "type": "link",
          "text": "How Google uses data in advertising",
          "url": "https://policies.google.com/technologies/ads"
        },
        {
          "type": "heading",
          "text": "7. Notifications"
        },
        {
          "type": "paragraph",
          "text": "The App may schedule local notifications with dictionary words. Notifications are generated on the device, do not pass through the Developer's servers and can be disabled in the system settings or in the App's notifications screen."
        },
        {
          "type": "heading",
          "text": "8. Updates and technical checks"
        },
        {
          "type": "paragraph",
          "text": "The App uses Expo Updates to receive over-the-air updates, sending technical data such as app version, platform, installation identifier and IP address to Expo (EAS) servers. To verify real internet connectivity before requesting ads, the App may also perform technical HTTP HEAD probes against diagnostic endpoints operated by Google, Cloudflare and Apple, exposing your IP address to those providers. Obtaining and updating the App through the stores is also subject to Apple's and Google's policies."
        },
        {
          "type": "heading",
          "text": "9. Sharing and subprocessors"
        },
        {
          "type": "paragraph",
          "text": "We do not sell personal data. We share data only with the providers needed to run the App, acting as subprocessors or independent controllers under their own policies:"
        },
        {
          "type": "list",
          "items": [
            "Google (AdMob, Firebase Analytics), for advertising, connectivity checks and usage statistics.",
            "Meta Platforms (Meta Audience Network), as an advertising mediation partner via Google AdMob.",
            "Cloudflare, for technical connectivity check probes (IP address only).",
            "Expo (EAS Update), for over-the-air update delivery.",
            "Apple and Google, as app stores, connectivity checks, distribution, updates and aggregated reports."
          ]
        },
        {
          "type": "link",
          "text": "Google Privacy Policy",
          "url": "https://policies.google.com/privacy"
        },
        {
          "type": "link",
          "text": "Meta Privacy Policy (Audience Network)",
          "url": "https://www.facebook.com/privacy/policy/"
        },
        {
          "type": "link",
          "text": "Cloudflare Privacy Policy",
          "url": "https://www.cloudflare.com/privacypolicy/"
        },
        {
          "type": "link",
          "text": "Apple Privacy",
          "url": "https://www.apple.com/legal/privacy/"
        },
        {
          "type": "heading",
          "text": "10. International transfers"
        },
        {
          "type": "paragraph",
          "text": "The providers listed above may process data outside Angola, including in the United States and the European Union. Those transfers rely on adequate contractual safeguards, such as the European Commission's Standard Contractual Clauses and, where applicable, the EU-U.S. Data Privacy Framework."
        },
        {
          "type": "heading",
          "text": "11. Retention"
        },
        {
          "type": "list",
          "items": [
            "Favourites, history, language and legal acceptance: until you delete them or uninstall the App.",
            "Analytics events: 14 months (retention configured in Firebase).",
            "Advertising data: according to Google's retention policies.",
            "Update technical data: for as long as needed to deliver the update, according to Expo."
          ]
        },
        {
          "type": "heading",
          "text": "12. Security"
        },
        {
          "type": "paragraph",
          "text": "We apply appropriate technical and organisational measures to protect data. Data stored locally is not encrypted by the app storage layer, so protecting the device with a passcode is recommended. No internet transmission is completely secure, so absolute security cannot be guaranteed."
        },
        {
          "type": "heading",
          "text": "13. Your rights"
        },
        {
          "type": "paragraph",
          "text": "Under the GDPR, the UK GDPR, Angola's Law 22/11 and, where applicable, the LGPD and US state laws, you may request access, rectification, erasure, restriction, portability or objection to processing, and withdraw consent at any time, without affecting the lawfulness of processing already carried out."
        },
        {
          "type": "list",
          "items": [
            "To exercise your rights, write to support@dicionarioangolano.com; we reply within 30 days.",
            "To withdraw ad consent, use \"Privacy and data\" in the App.",
            "To delete local data, remove items from history/favourites or uninstall the App.",
            "You may lodge a complaint with Romania's National Supervisory Authority for Personal Data Processing (ANSPDCP — dataprotection.ro), Angola's Data Protection Agency (APD — apd.ao), or your local supervisory authority."
          ]
        },
        {
          "type": "link",
          "text": "ANSPDCP — Romanian Data Protection Authority",
          "url": "https://www.dataprotection.ro/"
        },
        {
          "type": "link",
          "text": "Angola Data Protection Agency",
          "url": "https://www.apd.ao/"
        },
        {
          "type": "heading",
          "text": "14. Minors"
        },
        {
          "type": "paragraph",
          "text": "The App is not directed at children under 13 and does not intentionally collect data from minors. No processing is requested for advertising directed at children. If a legal guardian believes a minor provided data, they may contact us for erasure."
        },
        {
          "type": "heading",
          "text": "15. No sale and no sharing"
        },
        {
          "type": "paragraph",
          "text": "We do not sell personal data. Personalised advertising may be considered \"sharing\" under some US state laws; you can opt for non-personalised ads in \"Privacy and data\", which prevents that sharing for personalisation."
        },
        {
          "type": "heading",
          "text": "16. Automated decisions"
        },
        {
          "type": "paragraph",
          "text": "No decisions with legal or similarly significant effects are made solely on the basis of automated processing, including profiling."
        },
        {
          "type": "heading",
          "text": "17. Changes, version and contact"
        },
        {
          "type": "paragraph",
          "text": "This Policy may be updated to reflect changes in the App, our service providers or applicable law. Material changes will be communicated in the App and, whenever required by law, we will ask for your consent again. The last update date is shown at the top of the document."
        },
        {
          "type": "paragraph",
          "text": "Current version: 26 December 2026. For questions about this Policy, write to support@dicionarioangolano.com."
        }
      ]
    }
  }
};
