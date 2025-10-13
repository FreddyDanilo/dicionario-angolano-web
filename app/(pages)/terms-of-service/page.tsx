import Link from "next/link";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { ROUTES } from "@/constants/urls";

export const metadata: Metadata = {
  title: "Termos de Serviço - Dicionário angolano",
  description:
    "Conheça os Termos de Serviço do Dicionário angolano, o dicionário exclusivo que conecta você ao português angolano. Entenda suas responsabilidades e direitos ao utilizar nossos serviços.",
  openGraph: {
    url: `https://dicionarioangolano.com/terms-of-service`,
    type: "website",
    title: "Termos de Serviço - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "angolino",
    "termos de serviço",
    "dicionário",
    "angolano",
    "angola",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/terms-of-service` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function TermsOfServicePage() {
  return (
    <div className="gap-4 grid mx-auto p-4 w-full max-w-[1080px]">
      <Breadcrumbs items={[{ label: "Termos de Serviço" }]} />

      <div className="gap-2 grid">
        <h1 className="font-bold text-gray-700 text-2xl">Termos de Serviço</h1>
        <p className="text-gray-600 text-sm">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          Ao acessar e utilizar o Dicionário angolano, você concorda com estes
          Termos de Serviço. Por favor, leia-os atentamente antes de usar nossos
          serviços.
        </p>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">1. Serviços Oferecidos</h2>
        <p>O Dicionário angolano fornece:</p>
        <ul className="pl-4 list-disc list-inside">
          <li>Acesso ao dicionário de português angolano</li>
          <li>Recursos educacionais relacionados à língua</li>
          <li>Blog com conteúdo sobre cultura e língua angolana</li>
          <li>Ferramentas de pesquisa e consulta</li>
          <li>Recursos interativos de aprendizado</li>
        </ul>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">2. Uso Aceitável</h2>
        <p>Ao usar nossos serviços, você concorda em não:</p>
        <ul className="pl-4 list-disc list-inside">
          <li>Violar leis ou regulamentos aplicáveis</li>
          <li>Publicar conteúdo ofensivo ou inadequado</li>
          <li>Tentar acessar áreas restritas do sistema</li>
          <li>Realizar atividades que possam prejudicar o serviço</li>
          <li>Coletar dados de usuários sem autorização</li>
        </ul>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">3. Conteúdo do Usuário</h2>
        <p>Ao enviar conteúdo para o Dicionário angolano, você:</p>
        <ul className="pl-4 list-disc list-inside">
          <li>Mantém seus direitos autorais sobre o conteúdo</li>
          <li>Concede-nos licença para usar e exibir o conteúdo</li>
          <li>Garante que tem direitos sobre o conteúdo enviado</li>
          <li>Aceita que o conteúdo pode ser moderado</li>
        </ul>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">4. Propriedade Intelectual</h2>
        <p>
          Todo o conteúdo do Dicionário angolano está protegido por direitos
          autorais. O uso não autorizado pode resultar em ações legais.
        </p>
        <p>
          Para mais informações sobre uso do conteúdo, consulte nossa{" "}
          <Link
            href={ROUTES.content_policy}
            className="text-blue-600 hover:underline"
          >
            Política de Conteúdo
          </Link>
          .
        </p>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">5. Responsabilidades</h2>
        <p>O Dicionário angolano não se responsabiliza por:</p>
        <ul className="pl-4 list-disc list-inside">
          <li>Perdas ou danos indiretos</li>
          <li>Interrupções temporárias do serviço</li>
          <li>Precisão de todo o conteúdo fornecido</li>
          <li>Ações de outros usuários</li>
        </ul>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">6. Alterações nos Serviços</h2>
        <p>Reservamos o direito de:</p>
        <ul className="pl-4 list-disc list-inside">
          <li>Modificar ou descontinuar recursos</li>
          <li>Atualizar políticas</li>
          <li>Limitar acesso a determinados recursos</li>
          <li>Fazer alterações técnicas conforme necessário</li>
        </ul>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">7. Privacidade e Cookies</h2>
        <p>
          O uso de seus dados é regido por nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-600 hover:underline"
          >
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link
            href={ROUTES.cookie_policy}
            className="text-blue-600 hover:underline"
          >
            Política de Cookies
          </Link>
          .
        </p>
      </div>

      <div className="gap-2 grid">
        <h2 className="font-bold text-gray-700">8. Contato</h2>
        <p>
          Para dúvidas sobre estes termos, entre em contato através da nossa{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            página de contato
          </Link>
          .
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Termos de Serviço - Dicionário angolano"
        description="Conheça os termos de serviço do Dicionário angolano"
        url="https://dicionarioangolano.com/terms-of-service"
      />
    </div>
  );
}
