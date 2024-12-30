import styles from "./styles.module.css";
import Link from "next/link";

interface Props {
  item: { word: string; mean: string };
}

export function ItemMean({ item }: Props) {
  return (
    <Link href={`/word/${item.word}`} className={styles.area}>
      <span className="font-bold" style={{ textTransform: "capitalize" }}>
        {item.word}
      </span>
      <span className="subtitle">{item.mean}</span>
    </Link>
  );
}
