import { ContactForm } from "./components/contact-form";
import styles from "./page.module.css";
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
    <div className={styles.area}>
      <h1 className={styles.title}>Entre em Contato</h1>

      <p className="text">
        Se você tiver dúvidas, sugestões ou comentários sobre o Angolino,
        ficaremos felizes em ouvir você. Preencha o formulário abaixo para
        entrar em contato conosco.
      </p>

      <ContactForm />

      <h2 className={styles.subtitle}>Outras Formas de Contato</h2>

      <p className="text">
        Você também pode entrar em contato conosco por e-mail ou redes sociais:
      </p>

      <ul style={{ listStylePosition: "inside" }}>
        <li className="text">
          <strong>E-mail:</strong>{" "}
          <a href="mailto:freddydanilo2001@gmail.com">
            freddydanilo2001@gmail.com
          </a>
        </li>
        <li className="text">
          <strong>Facebook:</strong>{" "}
          <a href="https://www.facebook.com/freddudo.danilo/">
            facebook.com/freddudo.danilo
          </a>
        </li>
        <li className="text">
          <strong>Instagram:</strong>{" "}
          <a href="https://instagram.com/freddy.danilo">
            instagram.com/freddy_danilo
          </a>
        </li>
      </ul>
    </div>
  );
}
