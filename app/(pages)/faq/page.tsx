import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { ROUTES } from "@/constants/urls";
import { ChevronDownIcon } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "FAQ - Perguntas Frequentes - Dicionário angolano",
  description:
    "Encontre respostas para as perguntas mais frequentes sobre o Dicionário angolano. Tire suas dúvidas sobre como usar, pesquisar e contribuir para o nosso dicionário de português de Angola.",
  openGraph: {
    url: `https://dicionarioangolano.com/faq`,
    type: "website",
    title: "FAQ - Perguntas Frequentes - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "FAQ",
    "perguntas frequentes",
    "dúvidas",
    "ajuda",
    "dicionário angolano",
    "português de angola",
    "como usar",
    "pesquisar palavras",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/faq` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function FAQPage() {
  const categories = [...new Set(faqs.map((faq) => faq.category))];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "FAQ - Perguntas Frequentes" }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">
            Perguntas Frequentes
          </h1>
          <p className="text-md text-gray-600">
            Encontre respostas para as dúvidas mais comuns sobre o Dicionário
            angolano
          </p>
        </div>

        <div className="grid gap-4">
          {categories.map((category) => (
            <div key={category} className="grid gap-4">
              <h2 className="border-b border-gray-200 pb-2 text-lg font-semibold text-gray-700">
                {category}
              </h2>

              <div className="grid gap-3">
                {faqs
                  .filter((faq) => faq.category === category)
                  .map((faq, index) => (
                    <details
                      key={index}
                      className="group rounded-md border border-gray-200"
                    >
                      <summary className="flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50">
                        <span className="font-medium text-gray-700">
                          {faq.question}
                        </span>
                        <ChevronDownIcon
                          size={20}
                          className="text-gray-500 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="px-4 pb-4 text-gray-600">
                        <p>{faq.answer}</p>
                      </div>
                    </details>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-md border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-2 text-lg font-semibold text-blue-900">
            Não encontrou sua resposta?
          </h3>
          <p className="mb-4 text-blue-800">
            Se você não encontrou a resposta que procurava, não hesite em entrar
            em contato conosco.
          </p>
          <Link
            href={ROUTES.contact}
            className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Entrar em Contato
          </Link>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="FAQ - Perguntas Frequentes - Dicionário angolano"
        description="Encontre respostas para as perguntas mais frequentes sobre o Dicionário angolano"
        url={`https://dicionarioangolano.com/faq`}
      />
    </div>
  );
}
