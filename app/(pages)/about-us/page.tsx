import { WORDS } from "@/assets/database/database";
import styles from "./page.module.css";
import { CREDITS } from "./credits";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre - Angolino",
  description:
    "Angolino é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
  openGraph: {
    url: "https://angolino.freddydanilo.com/sobre",
    type: "website",
    title: "Sobre o Angolino - Dicionário Angolano",
    description:
      "Angolino é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: [
    "angolino",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "cultura de angola",
    "língua portuguesa",
  ],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/sobre" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function AboutUsPage() {
  return (
    <div className={styles.area}>
      <h1 className={styles.title}>Sobre</h1>

      <p className="text">
        O Angolino é um projeto dedicado à preservação e promoção do português
        angolano. Nosso objetivo é fornecer uma plataforma para que todos possam
        aprender e entender melhor as palavras e expressões que fazem parte da
        rica cultura linguística de Angola.
      </p>

      <p className="text">
        Não se trata de gírias, mas de palavras autênticas do nosso português,
        muitas das quais têm origem nas línguas nacionais de Angola. É
        importante ressaltar que estas palavras fazem parte da identidade e
        cultura de nosso povo, e não devem ser tratadas como gírias.
      </p>

      <p className="text">
        Atualmente, contamos com aproximadamente {WORDS.length} palavras
        registradas em nossa plataforma, e estamos constantemente trabalhando
        para expandir nosso conteúdo e trazer mais riqueza para a nossa língua.
      </p>

      <h2 className={styles.title}>Créditos</h2>

      <p className="text">
        O Angolino não seria possível sem a colaboração de várias pessoas que
        contribuíram com seu tempo e conhecimento. Agradecemos imensamente a
        todos os envolvidos na construção deste projeto. Aqui estão alguns dos
        nossos colaboradores:
      </p>

      {CREDITS.map((user, index) => (
        <Link
          className={styles.credit}
          href={user.link}
          key={index}
          target="_blank"
        >
          <div className={styles.user}>
            <span className="text">{user.name}</span>
            <span className={styles.subtitle}>{user.role}</span>
          </div>

          <span className="button">Seguir</span>
        </Link>
      ))}
    </div>
  );
}
