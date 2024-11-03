import { WORDS } from "@/assets/database/database";
import styles from "./page.module.css";
import { CREDITS } from "./credits";
import Link from "next/link";

export default function AboutUsPage() {
  return (
    <div className={styles.area}>
      <span className={styles.title}>Descrição</span>

      <span className="text">
        Projeto criado com a intenção de preservar o nosso português e mostrar
        ele a fora.
      </span>

      <span className="text">
        Não são gírias, são palavras do nosso português, muitas de origem de
        línguas nacionais, evitem que pessoas estrangeiras chamam o que é nosso
        de gíria.
      </span>

      <span className="text">
        Já contamos com aproximadamente {WORDS.length} palavras.
      </span>

      <span className={styles.title}>Créditos</span>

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
