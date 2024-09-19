import { MenuIcon } from "lucide-react";
import styles from "./styles.module.css";
import Link from "next/link";

export function Navbar() {
  return (
    <div className={styles.area}>
      <div className={styles.container}>
        <Link className={styles.title} href="/">
          Português de Angola
        </Link>

        <MenuIcon size={22} color="#202020" />
      </div>
    </div>
  );
}
