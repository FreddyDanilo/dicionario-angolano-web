import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { ROUTES } from "@/constants/urls";

export const metadata: Metadata = {
  title: "Política de Cookies - Dicionário angolano",
  description:
    "Entenda como utilizamos cookies no Dicionário angolano para melhorar sua experiência de navegação e personalizar conteúdo.",
  openGraph: {
    url: `https://dicionarioangolano.com/cookie-policy`,
    type: "website",
    title: "Política de Cookies - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["cookies", "política", "privacidade", "dicionário angolano"],
  alternates: { canonical: `https://dicionarioangolano.com/cookie-policy` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Política de Cookies" }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          Política de Cookies
        </h1>
        <p className="text-md text-gray-600">
          Última atualização: {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>
          Esta Política de Cookies explica como o Dicionário angolano utiliza
          cookies e tecnologias similares para melhorar sua experiência de
          navegação.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">1. O que são Cookies?</h2>
        <p>
          Cookies são pequenos arquivos de texto que são armazenados no seu
          dispositivo quando você visita um website. Eles ajudam o site a
          lembrar informações sobre sua visita.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">2. Como Utilizamos Cookies</h2>
        <p>Utilizamos cookies para:</p>
        <ul className="list-inside list-disc pl-4">
          <li>Melhorar a funcionalidade do site</li>
          <li>Analisar o tráfego do site</li>
          <li>Personalizar conteúdo</li>
          <li>Lembrar suas preferências</li>
          <li>Fornecer anúncios relevantes</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">3. Tipos de Cookies</h2>

        <div className="grid gap-4">
          <div className="rounded-md border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              Cookies Essenciais
            </h3>
            <p className="text-sm text-gray-600">
              Necessários para o funcionamento básico do site. Não podem ser
              desativados.
            </p>
          </div>

          <div className="rounded-md border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              Cookies Analíticos
            </h3>
            <p className="text-sm text-gray-600">
              Utilizados para entender como os visitantes interagem com o site
              (Google Analytics).
            </p>
          </div>

          <div className="rounded-md border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              Cookies de Publicidade
            </h3>
            <p className="text-sm text-gray-600">
              Utilizados para exibir anúncios relevantes e medir sua eficácia
              (Google AdSense).
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">4. Gerenciar Cookies</h2>
        <p>
          Você pode controlar e gerenciar cookies através das configurações do
          seu navegador. Note que desabilitar cookies pode afetar a
          funcionalidade do site.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">5. Cookies de Terceiros</h2>
        <p>Utilizamos serviços de terceiros que podem definir cookies:</p>
        <ul className="list-inside list-disc pl-4">
          <li>Google Analytics - para análise de tráfego</li>
          <li>Google AdSense - para exibição de anúncios</li>
          <li>Facebook Pixel - para rastreamento de conversões</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">6. Suas Escolhas</h2>
        <p>
          Ao continuar navegando em nosso site, você concorda com o uso de
          cookies conforme descrito nesta política. Para mais informações sobre
          privacidade, consulte nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-600 hover:underline"
          >
            Política de Privacidade
          </Link>
          .
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Política de Cookies - Dicionário angolano"
        description="Entenda como utilizamos cookies no Dicionário angolano"
        url="https://dicionarioangolano.com/cookie-policy"
      />
    </div>
  );
}
