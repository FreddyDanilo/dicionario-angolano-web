import { ContactForm } from "@/app/components/contact-form";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato - Dicionário angolano",
  description:
    "Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}contact`,
    type: "website",
    title: "Contato - Dicionário angolano",
    description:
      "Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "contato",
    "suporte",
    "dúvidas",
    "comentários",
    "angolino",
    "dicionário angolano",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}contact` },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Contato" }]} />

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Entre em Contato</h1>
        <p>
          Se você tiver dúvidas, sugestões ou comentários sobre o Dicionário
          angolano, ficaremos felizes em ouvir você. Por favor, seja gentil,
          pois, às vezes, nossas mães leem nossos e-mails. Preencha o formulário
          abaixo para entrar em contato conosco.
        </p>
      </div>

      <ContactForm />

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Outras Formas de Contato</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-md border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">E-mail</h3>
            <p className="text-sm text-gray-600">
              Para sugestões e dúvidas gerais:
            </p>
            <a
              href="mailto:contato@dicionarioangolano.com"
              className="text-blue-600 hover:underline"
            >
              contato@dicionarioangolano.com
            </a>
          </div>

          <div className="rounded-md border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">Redes Sociais</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href="https://www.instagram.com/freddy_danilo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/freddudo.danilo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Tempo de Resposta</h2>
        <p className="text-sm text-gray-600">
          Respondemos normalmente em até 5 dias úteis. Para questões urgentes,
          utilize nossas redes sociais para um contato mais rápido.
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Contato - Dicionário angolano"
        description="Entre em contato com a equipe do Dicionário angolano para dúvidas, sugestões ou comentários"
        url="https://dicionarioangolano.com/contact"
      />
    </div>
  );
}
