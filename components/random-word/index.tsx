import styles from "./styles.module.css";
import Link from "next/link";
import { WORDS } from "@/assets/database/database";
import { ArrowRight } from "lucide-react";

export function RandomWord() {
  const { word, means } = WORDS[Math.floor(Math.random() * WORDS.length)];

  return (
    <Link href={`/word/${word}`} className={styles.area}>
      <span className="subtitle">Palavra aleatória</span>

      <div className={styles.button}>
        <ArrowRight size={16} color="black" />
      </div>

      <span className="font-bold" style={{ textTransform: "capitalize" }}>
        {word}
      </span>

      <span className="subtitle">Significados</span>

      <span className="font-bold">{means[0]}</span>
    </Link>
  );
}
