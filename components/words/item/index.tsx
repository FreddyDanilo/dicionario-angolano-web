import styles from "./styles.module.css";
import Link from "next/link";
import { Word } from "@/interfaces/word";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import { getAudio } from "@/assets/database/audios";

interface Props {
  item: Word;
}

export function Item({ item }: Props) {
  const hasAudio = getAudio(item.word);
  const hasExample = item.examples;

  return (
    <Link href={`/word/${item.word}`} className={styles.area}>
      <span className="font-bold" style={{ textTransform: "capitalize" }}>
        {item.word}
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {item.isSensitive && (
          <div
            title="Palavra sensível"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            <TriangleAlertIcon size={16} color="rgb(60,60,60)" />
          </div>
        )}

        {hasExample && (
          <div
            title="Exemplos disponíveis"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            <MessageCircleMoreIcon size={16} color="rgb(60,60,60)" />
          </div>
        )}

        {hasAudio && (
          <div
            title="Áudio disponível"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            <Volume2Icon size={16} color="rgb(60,60,60)" />
          </div>
        )}
      </div>
    </Link>
  );
}
