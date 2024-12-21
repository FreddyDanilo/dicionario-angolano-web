import styles from "./styles.module.css";
import Link from "next/link";
import { Word } from "@/interfaces/word";
import { MessageCircleMoreIcon, Volume2Icon } from "lucide-react";
import { getAudio } from "@/assets/database/audios";

interface Props {
  item: Word;
}

export function Item({ item }: Props) {
  const hasAudio = getAudio(item.word);
  const hasExample = item.examples;

  return (
    <Link href={`/word/${item.word}`} className={styles.area}>
      <span className="text" style={{ textTransform: "capitalize" }}>
        {item.word}
      </span>

      <div className={styles.details}>
        {hasExample && (
          <div title="Exemplos disponíveis">
            <MessageCircleMoreIcon size={16} color="rgb(60,60,60)" />
          </div>
        )}

        {hasAudio && (
          <div title="Áudio disponível">
            <Volume2Icon size={16} color="rgb(60,60,60)" />
          </div>
        )}
      </div>
    </Link>
  );
}
