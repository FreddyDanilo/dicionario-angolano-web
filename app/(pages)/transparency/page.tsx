import { Metadata } from "next";
import { ROUTES } from "@/constants/urls";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transparência - Dicionário angolano",
  description:
    "Saiba tudo sobre como o Dicionário angolano opera, desde os nossos objetivos até as práticas que mantêm a confiança dos nossos usuários. A transparência é uma prioridade para nós.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}transparency`,
    type: "website",
    title: "Transparência - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "transparência",
    "angolino",
    "angolano",
    "dicionário",
    "confiança",
    "angola",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}transparency` },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function TransparencyPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Transparência" }]} />

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Transparência</h1>
        <p className="text-sm text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          No Dicionário angolano, acreditamos que a confiança é fundamental para
          o relacionamento com nossos usuários. Por isso, nos esforçamos para
          ser transparentes sobre como operamos, nossas práticas e nossos
          compromissos com a qualidade e a segurança.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">1. Nossa Missão</h2>
        <p>
          Nosso objetivo é fornecer uma ferramenta única para ajudar a explorar
          o português angolano e aproximar as pessoas da cultura e língua de
          Angola.
        </p>
        <p>
          Estamos empenhados em oferecer um serviço acessível, confiável e útil
          para estudantes, profissionais e qualquer pessoa interessada em
          entender mais sobre a riqueza linguística de Angola.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          2. Compromisso com a Privacidade
        </h2>
        <p>
          A privacidade dos nossos usuários é uma prioridade. Respeitamos e
          protegemos suas informações pessoais, conforme descrito em nossa
          &nbsp;
          <Link
            href={ROUTES.privacy_policy}
            className="font-bold hover:underline"
          >
            Política de Privacidade
          </Link>
          . Estamos comprometidos em adotar medidas rigorosas de segurança e em
          ser claros sobre como coletamos e utilizamos os dados.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          3. Transparência nas Operações
        </h2>
        <p>
          O Dicionário angolano é operado de forma transparente. Compartilhamos
          claramente nossas práticas de coleta de dados, como são usados e quem
          tem acesso a eles.
        </p>
        <p>
          Trabalhamos constantemente para melhorar nossos processos e garantir
          que todas as operações sejam realizadas de maneira ética e em
          conformidade com as leis e regulamentos.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Fontes de Receita</h2>
        <p>
          Para manter a operação do Dicionário angolano, utilizamos várias
          fontes de receita, incluindo publicidade, parcerias e outros serviços.
          Isso nos permite continuar oferecendo nosso dicionário e outros
          recursos de forma gratuita para todos os usuários.
        </p>
        <p>
          Garantimos que nossa receita não comprometa a experiência ou os
          interesses dos nossos usuários.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          5. Feedback e Melhoria Contínua
        </h2>
        <p>
          Valorizamos o feedback dos nossos usuários e usamos suas sugestões
          para melhorar continuamente nossos serviços.
        </p>
        <p>
          Estamos sempre abertos a sugestões e críticas construtivas, pois
          acreditamos que isso nos ajuda a oferecer a melhor experiência
          possível.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">6. Responsabilidade Social</h2>
        <p>
          O Dicionário angolano está comprometido com a responsabilidade social.
          Além de proporcionar um dicionário útil, buscamos apoiar iniciativas
          culturais, educacionais e sociais em Angola.
        </p>
        <p>
          Queremos contribuir para o desenvolvimento de nossa comunidade e para
          a preservação da língua e cultura angolana.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">7. Contato</h2>
        <p className="font-bold">
          Se você tiver dúvidas sobre nossa operação, práticas ou quiser sugerir
          melhorias, estamos sempre disponíveis para ouvir nossos usuários,
          entre em contato conosco:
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
        title="Transparência - Dicionário angolano"
        description="Informações sobre transparência, operações e práticas do Dicionário angolano"
        url="https://dicionarioangolano.com/transparency"
      />
    </div>
  );
}
