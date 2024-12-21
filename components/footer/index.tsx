import Link from "next/link";
import styles from "./styles.module.css";
import Image from "next/image";
import { Profile } from "../profile";
import { URL } from "@/contants/urls";

export function Footer() {
  return (
    <div className={styles.area}>
      <div className={styles.container}>
        <div>
          <Link className={styles.brand} href="/">
            <Image
              src="/logo.png"
              width={28}
              height={28}
              alt="Dicionário de Português de Angola - Angolino"
              sizes="100vw"
              style={{ borderRadius: 4 }}
              title="Angolino"
            />

            <div>
              <p style={{ fontSize: 14, color: "#202020", fontWeight: 600 }}>
                Dicionário de Português de Angola
              </p>

              <p style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}>
                Angolino
              </p>
            </div>
          </Link>

          <p
            style={{
              fontSize: 12,
              color: "#606060",
              marginTop: 8,
              marginBottom: 8,
            }}
          >
            Surpreenda-se ao descobrir o verdadeiro significado por trás das
            palavras que dão vida à cultura de Angola.
          </p>

          <Profile />

          <p
            style={{
              fontSize: 12,
              color: "#606060",
              marginTop: 8,
              marginBottom: 8,
            }}
          >
            &copy; Angolino 2024. Todos direitos reservados
          </p>
        </div>

        <div className={styles.add_ons}>
          <p style={{ fontSize: 14, color: "#202020", fontWeight: 600 }}>
            Recomendações
          </p>

          <Link href={URL.google_play_dudopost}>
            <p style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}>
              Dudopost
            </p>
          </Link>
        </div>
      </div>

      <div className={styles.legal}>
        <Link
          href={URL.privacy_policy}
          style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}
        >
          Política de Privacidade
        </Link>

        <span style={{ color: "#606060", fontSize: 12 }}>•</span>

        <Link
          href={URL.terms_of_use}
          style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}
        >
          Termos de Uso
        </Link>

        <span style={{ color: "#606060", fontSize: 12 }}>•</span>

        <Link
          href={URL.transparency}
          style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}
        >
          Transparência
        </Link>

        <span style={{ color: "#606060", fontSize: 12 }}>•</span>

        <Link
          href={URL.about_us}
          style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}
        >
          Sobre
        </Link>

        <span style={{ color: "#606060", fontSize: 12 }}>•</span>

        <Link
          href={URL.contact}
          style={{ fontSize: 12, color: "#606060", fontWeight: 600 }}
        >
          Contato
        </Link>
      </div>
    </div>
  );
}
