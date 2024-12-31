import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato - Angolino",
  description:
    "Entre em contato com a equipe do Angolino para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
  openGraph: {
    url: "https://angolino.freddydanilo.com/contato",
    type: "website",
    title: "Contato - Angolino",
    description:
      "Entre em contato com a equipe do Angolino para dúvidas, sugestões ou comentários. Estamos aqui para ajudar!",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: [
    "contato",
    "suporte",
    "dúvidas",
    "comentários",
    "angolino",
    "dicionário angolano",
  ],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/contato" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Entre em Contato</h1>
        <p className="font-bold">
          Se você tiver dúvidas, sugestões ou comentários sobre o Angolino,
          ficaremos felizes em ouvir você. Preencha o formulário abaixo para
          entrar em contato conosco.
        </p>
      </div>

      <ContactForm />

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Outras Formas de Contato</h2>

        <p className="font-bold">
          Você também pode entrar em contato conosco por e-mail ou redes
          sociais:
        </p>

        <p className="font-bold">
          <span>E-mail:</span>{" "}
          <Link href="mailto:freddydanilo2001@gmail.com" className="underline">
            freddydanilo2001@gmail.com
          </Link>
        </p>
        <p className="font-bold">
          <span>Facebook:</span>{" "}
          <Link
            href="https://www.facebook.com/freddudo.danilo/"
            className="underline"
          >
            facebook.com/freddudo.danilo
          </Link>
        </p>
        <p className="font-bold">
          <span>Instagram:</span>{" "}
          <Link
            href="https://instagram.com/freddy.danilo"
            className="underline"
          >
            instagram.com/freddy_danilo
          </Link>
        </p>
      </div>
    </div>
  );
}
