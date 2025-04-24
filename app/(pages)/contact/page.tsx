import Link from "next/link";
import { ContactForm } from "@/app/components/contact-form";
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

        <p>
          Você também pode entrar em contato conosco por e-mail ou redes
          sociais:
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
          <span className="font-bold">Facebook:</span>{" "}
          <Link
            href="https://www.facebook.com/freddudo.danilo/"
            className="hover:underline"
          >
            facebook.com/freddudo.danilo
          </Link>
        </p>
        <p>
          <span className="font-bold">Instagram:</span>{" "}
          <Link
            href="https://instagram.com/freddy.danilo"
            className="hover:underline"
          >
            instagram.com/freddy_danilo
          </Link>
        </p>
      </div>
    </div>
  );
}
