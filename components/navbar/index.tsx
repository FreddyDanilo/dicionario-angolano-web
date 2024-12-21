import { MenuIcon } from "lucide-react";
import styles from "./styles.module.css";
import Link from "next/link";
import { URL } from "@/contants/urls";
import Image from "next/image";

export function Navbar() {
  return (
    <div className={styles.area}>
      <div className={styles.container}>
        <Link className={styles.title} href="/">
          <div className={styles.brand}>
            <Image
              src="/logo.png"
              width={28}
              height={28}
              alt="Dicionário de Português de Angola - Angolino"
              sizes="100vw"
              style={{ borderRadius: 4 }}
              title="Angolino"
            />

            <span>Português de Angola</span>
          </div>
        </Link>

        <div className={styles.menu}>
          <MenuIcon size={22} color="#202020" />

          <div className={styles.dropdown}>
            <Link href={"/"} className={styles.link}>
              Página Inicial
            </Link>

            <Link href={URL.about_us} className={styles.link}>
              Sobre
            </Link>

            <Link
              href={URL.google_play}
              target="_blank"
              className={styles.link}
            >
              Aplicativo na Google Play
            </Link>

            <Link href={URL.contact} className={styles.link}>
              Contato
            </Link>

            <Link href={URL.transparency} className={styles.link}>
              Transparência
            </Link>

            <Link href={URL.terms_of_use} className={styles.link}>
              Termos de Uso
            </Link>

            <Link href={URL.privacy_policy} className={styles.link}>
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
