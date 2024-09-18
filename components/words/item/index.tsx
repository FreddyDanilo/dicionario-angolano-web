import styles from "./styles.module.css";
import Link from "next/link";
import { Word } from "@/interfaces/word";

interface Props {
  item: Word;
}

export function Item({ item }: Props) {
  return (
    <Link href={`/word/${item.word}`} className={styles.area}>
      <span className="text">{item.word}</span>
    </Link>
  );
}
