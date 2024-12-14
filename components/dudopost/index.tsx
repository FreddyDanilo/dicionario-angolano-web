import Link from "next/link";
import styles from "./styles.module.css";
import { URL } from "@/contants/urls";

export function Dudopost() {
  return (
    <div className={styles.area}>
      <div>
        <span style={{ fontSize: 18, color: "#fff", fontWeight: 600 }}>
          Dificuldades para criar conteúdos nas redes sociais?
        </span>

        <p style={{ fontSize: 14, color: "#ccc", marginTop: 8 }}>
          Com o DudoPost, acabou-se! Baixe agora e transforme suas postagens em
          verdadeiros sucessos.
        </p>
      </div>

      <div className={styles.profile_area}>
        <div className={styles.profile}>
          <div className={styles.cover} />

          <span style={{ fontSize: 16, color: "#fff", fontWeight: 600 }}>
            Dudopost
          </span>
        </div>

        <Link
          className={styles.button}
          href={URL.google_play_dudopost}
          target="_blank"
        >
          Baixar na Google Play
        </Link>
      </div>
    </div>
  );
}
