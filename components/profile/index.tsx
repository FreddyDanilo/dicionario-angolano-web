import Image from "next/image";
import styles from "./styles.module.css";
import Link from "next/link";
import { URL } from "@/contants/urls";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export function Profile() {
  return (
    <div className={styles.area}>
      <div className={styles.user}>
        <p style={{ fontSize: 14, color: "#202020", fontWeight: 600 }}>
          Desenvolvido por Freddy Danilo
        </p>

        <Image
          src="/freddy-danilo.jpg"
          width={28}
          height={28}
          alt="Freddy Danilo"
          sizes="100vw"
          className={styles.avatar}
          title="Freddy Danilo"
        />
      </div>

      <div className={styles.follow_me}>
        <p style={{ fontSize: 12, color: "#606060" }}>Me siga no</p>

        <Link href={URL.my_linkedin} target="_blank">
          <FaLinkedin />
        </Link>

        <Link href={URL.my_instagram} target="_blank">
          <FaInstagram />
        </Link>

        <Link href={URL.my_facebook} target="_blank">
          <FaFacebook />
        </Link>

        <Link href={URL.my_youtube} target="_blank">
          <FaYoutube />
        </Link>
      </div>
    </div>
  );
}
