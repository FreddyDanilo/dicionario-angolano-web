import styles from "./styles.module.css";
import Link from "next/link";
import { URL } from "@/contants/urls";

export function Download() {
  return (
    <Link
      className={styles.area}
      href={URL.google_play}
      aria-label="Baixar o dicionário angolano"
    >
      <span className="text">Aplicativo no Google Play</span>

      <span className="button">Baixar</span>
    </Link>
  );
}
