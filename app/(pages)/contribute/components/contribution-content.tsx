"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { useLanguage } from "@/app/context/language-context";
import { ROUTES } from "@/constants/urls";
import { BookOpenIcon, HeartIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { ContributionForm } from "./contribution-form";
import { ContributionGuidelines } from "./contribution-guidelines";
import { ContributionSteps } from "./contribution-steps";

export function ContributionContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("contribute.title") }]} />

      <div className="grid gap-4">
        <div className="grid gap-4">
          <div className="grid gap-2">
            <h1 className="text-2xl font-bold text-gray-700">
              {t("contribute.h1")}
            </h1>
            <p className="text-md text-gray-600">{t("contribute.intro")}</p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-linear-to-r from-blue-50 to-purple-50 p-6 lg:p-8">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <HeartIcon size={32} className="text-blue-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  Feito com Amor
                </h3>
                <p className="text-sm text-gray-600">
                  Cada palavra do nosso dicionário é cuidadosamente revisada e
                  adicionada com carinho.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <UsersIcon size={32} className="text-green-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  Comunidade Ativa
                </h3>
                <p className="text-sm text-gray-600">
                  Mais de 1.000 pessoas já contribuíram com palavras e sugestões
                  para nosso dicionário.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                  <BookOpenIcon size={32} className="text-purple-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  Preservação Cultural
                </h3>
                <p className="text-sm text-gray-600">
                  Cada contribuição ajuda a preservar a riqueza linguística e
                  cultural de Angola.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-700">
                Formas de Contribuir
              </h2>

              <div className="grid gap-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="mb-2 font-semibold text-gray-700">
                    📝 Sugerir Novas Palavras
                  </h3>
                  <p className="text-sm text-gray-600">
                    Conhece uma palavra angolana que não está no nosso
                    dicionário? Sugira para nós! Inclua a palavra, significado
                    e, se possível, exemplos de uso.
                  </p>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="mb-2 font-semibold text-gray-700">
                    ✏️ Correções e Melhorias
                  </h3>
                  <p className="text-sm text-gray-600">
                    Encontrou algum erro ou tem uma sugestão de melhoria?
                    Reporte através do botão &quot;Erro encontrado?&quot; nas
                    páginas das palavras.
                  </p>
                </div>

                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="mb-2 font-semibold text-gray-700">
                    💬 Exemplos de Uso
                  </h3>
                  <p className="text-sm text-gray-600">
                    Ajude a enriquecer nosso dicionário sugerindo frases e
                    contextos onde as palavras são usadas no dia a dia em
                    Angola.
                  </p>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="mb-2 font-semibold text-gray-700">
                    🎵 Gravações de Áudio
                  </h3>
                  <p className="text-sm text-gray-600">
                    Se você tem uma boa pronúncia angolana, pode nos ajudar
                    gravando áudios para as palavras do dicionário.
                  </p>
                </div>
              </div>
            </div>

            <ContributionSteps />

            <ContributionGuidelines />
          </div>

          <div className="grid gap-4">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-green-900">
                Contribuição Rápida
              </h3>
              <p className="mb-4 text-sm text-green-800">
                Tem uma palavra para sugerir agora mesmo? Use o formulário
                abaixo:
              </p>
              <ContributionForm />
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-blue-900">
                Impacto da Comunidade
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    Contribuições recebidas
                  </span>
                  <span className="font-semibold text-blue-900">+100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    Palavras adicionadas
                  </span>
                  <span className="font-semibold text-blue-900">+300</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    Correções aplicadas
                  </span>
                  <span className="font-semibold text-blue-900">+100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    Contribuidores ativos
                  </span>
                  <span className="font-semibold text-blue-900">+50</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-purple-200 bg-purple-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-purple-900">
                Reconhecimento
              </h3>
              <p className="mb-4 text-sm text-purple-800">
                Valorizamos cada contribuição! Contribuidores ativos são
                reconhecidos:
              </p>
              <ul className="space-y-2 text-sm text-purple-800">
                <li>• Créditos na página &quot;Sobre&quot;</li>
                <li>• Menção nas redes sociais</li>
                <li>• Certificado de contribuição</li>
                <li>• Acesso antecipado a novidades</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-700">
                Precisa de Ajuda?
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                Tem dúvidas sobre como contribuir? Entre em contato conosco!
              </p>
              <Link
                href={ROUTES.contact}
                className="inline-flex items-center rounded-xl bg-gray-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700"
              >
                Falar Conosco
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("contribute.meta_title")}
        description={t("contribute.meta_description")}
        url={"https://dicionarioangolano.com/contribute"}
      />
    </div>
  );
}
