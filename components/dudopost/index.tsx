import Link from "next/link";
import styles from "./styles.module.css";
import { URL } from "@/contants/urls";

export function Dudopost() {
  return (
    <div className={styles.area}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 600 }}>
        Conheça o nosso editor de imagens para dar asas à sua criatividade!
      </span>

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
