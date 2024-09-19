import styles from "./styles.module.css";
import Link from "next/link";
import { CREDITS } from "./credits";
import { words } from "@/assets/database/words.json";
import { URL } from "@/contants/urls";

export function Menu() {
  return (
    <div className={styles.area}>
      <h1 className={styles.title}>Descrição</h1>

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
        Já contamos com aproximadamente {words.length} palavras.
      </span>

      <h1 className={styles.title}>Créditos</h1>

      {CREDITS.map((user, index) => (
        <div className={styles.credit} key={index}>
          <div className={styles.user}>
            <span className="text">{user.name}</span>
            <span className="subtitle">{user.role}</span>
          </div>

          <Link href={user.link} target="_blank" className="button">
            Seguir
          </Link>
        </div>
      ))}

      <h1 className={styles.title}>Mais informações</h1>

      <div className={styles.credit}>
        <Link href={URL.google_play} className={styles.credit}>
          <span className="text">Avalia-nos no Google Play</span>
          <span className="button">Avaliar</span>
        </Link>
      </div>

      <div className={styles.credit}>
        <Link href="/privacy-policy" className={styles.credit}>
          <span className="text">Política de Privacidade</span>
          <span className={styles.follow}>Abrir</span>
        </Link>
      </div>
    </div>
  );
}
