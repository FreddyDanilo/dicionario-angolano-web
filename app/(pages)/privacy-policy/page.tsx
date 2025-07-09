import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";

export const metadata: Metadata = {
  title: "Política de Privacidade - Dicionário angolano",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}privacy-policy`,
    type: "website",
    title: "Política de Privacidade - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}privacy-policy` },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Política de Privacidade" }]} />

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">
          Política de Privacidade
        </h1>
        <p className="text-sm text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          O Dicionário angolano valoriza a privacidade de seus usuários e se
          compromete a proteger as informações pessoais coletadas através de
          nosso site e aplicativo de dicionário.
        </p>
        <p>
          Esta política de privacidade descreve como coletamos, utilizamos,
          armazenamos e protegemos os dados dos usuários.
        </p>
        <p>
          Ao utilizar o Dicionário angolano, você concorda com os termos
          descritos nesta política.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">1. Coleta de Informações</h2>
        <h3 className="text-md font-bold text-gray-700">
          1.1. Informações fornecidas pelos usuários
        </h3>
        <p>
          Podemos coletar informações pessoais fornecidas diretamente por você,
          como nome, endereço de e-mail ou outras informações necessárias para
          funcionalidades específicas, como criar uma conta ou fornecer
          feedback.
        </p>
        <h3 className="text-md mt-2 font-bold text-gray-700">
          1.2. Informações coletadas automaticamente
        </h3>
        <p className="font-bold">
          Durante o uso do Dicionário angolano, podemos coletar automaticamente:
        </p>
        <ul className="list-inside list-disc pl-4">
          <li>
            <span className="font-bold">Dados de uso:</span> tempo de
            utilização, consultas realizadas no dicionário, interações com o
            conteúdo.
          </li>
          <li>
            <span className="font-bold">Informações do dispositivo:</span>{" "}
            modelo, sistema operacional, endereço IP.
          </li>
          <li>
            <span className="font-bold">Dados de localização aproximada:</span>{" "}
            caso você permita o acesso às configurações de localização do
            dispositivo.
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">2. Uso das Informações</h2>
        <p className="font-bold">Utilizamos as informações coletadas para:</p>
        <ul className="list-inside list-disc pl-4">
          <li>
            Fornecer e melhorar a funcionalidade do site e do aplicativo
            Dicionário angolano.
          </li>
          <li>
            Personalizar a experiência do usuário com base em suas interações.
          </li>
          <li>
            Enviar notificações importantes, como atualizações, ou materiais
            promocionais, mediante consentimento.
          </li>
          <li>
            Analisar o uso do site e aplicativo para melhorar os conteúdos e
            funcionalidades.
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Compartilhamento de Informações
        </h2>
        <p className="font-bold">
          Não vendemos, alugamos ou compartilhamos suas informações pessoais
          para fins comerciais. No entanto, podemos compartilhar dados:
        </p>
        <ul className="list-inside list-disc pl-4">
          <li>
            Com prestadores de serviços que auxiliam na operação do site ou
            aplicativo.
          </li>
          <li>
            Quando exigido por lei ou para responder a solicitações legais.
          </li>
          <li>
            Para proteger os direitos, a propriedade ou a segurança do
            Dicionário angolano e de seus usuários.
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          4. Armazenamento e Segurança das Informações
        </h2>
        <p>
          Armazenamos suas informações em servidores seguros e utilizamos
          medidas técnicas e organizacionais adequadas para protegê-las. No
          entanto, nenhuma transmissão de dados pela internet é totalmente
          segura. Fazemos o possível para proteger seus dados, mas não podemos
          garantir segurança absoluta.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          5. Cookies e Tecnologias Semelhantes
        </h2>
        <p>
          O Dicionário angolano utiliza cookies e tecnologias semelhantes para
          melhorar a navegação, analisar o uso do site e personalizar o
          conteúdo. Você pode gerenciar ou desativar cookies diretamente nas
          configurações do seu navegador ou dispositivo.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          6. Alterações a Esta Política de Privacidade
        </h2>
        <p>
          Podemos atualizar esta política periodicamente. Notificaremos os
          usuários sobre mudanças significativas por meio de avisos no site,
          aplicativo ou por e-mail. Recomendamos que você revise esta política
          regularmente para se manter informado.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">7. Contato</h2>
        <p className="font-bold">
          Em caso de dúvidas sobre esta política de privacidade ou sobre como
          tratamos seus dados pessoais, entre em contato conosco:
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

      <SchemaOrg
        type="website"
        title="Política de Privacidade - Dicionário angolano"
        description="Política de privacidade do Dicionário angolano sobre coleta, uso e proteção de dados pessoais"
        url="https://dicionarioangolano.com/privacy-policy"
      />
    </div>
  );
}
