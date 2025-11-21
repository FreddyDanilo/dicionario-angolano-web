import { ROUTES } from "@/constants/urls";
import { Word } from "@/interfaces/word";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import Link from "next/link";

interface Props {
  item: Word;
}

export function WordItem({ item }: Props) {
  const hasAudio = item.audio;
  const hasExample = item.examples;

  return (
    <Link
      href={ROUTES.word + `/${item.word}`}
      className={
        "flex items-center justify-between gap-2 rounded-md border border-gray-300 bg-gray-50 p-4 transition duration-200 hover:border-gray-500"
      }
      aria-label={`Ver palavra: ${item.word}${item.isSensitive ? " (conteúdo sensível)" : ""}`}
    >
      <p className="flex items-center gap-2 font-bold capitalize">
        {item.word}
      </p>

      <div className="flex items-center gap-1" aria-label="Recursos disponíveis">
        {item.isSensitive && (
          <div title="Palavra sensível" className="flex items-center gap-1">
            <TriangleAlertIcon size={16} className="text-yellow-500" aria-label="Conteúdo sensível" />
          </div>
        )}

        {hasExample && (
          <div title="Exemplos disponíveis" className="flex items-center gap-1">
            <MessageCircleMoreIcon size={16} className="text-gray-700" aria-label="Tem exemplos" />
          </div>
        )}

        {hasAudio && (
          <div title="Áudio disponível" className="flex items-center gap-1">
            <Volume2Icon size={16} className="text-gray-700" aria-label="Tem áudio" />
          </div>
        )}
      </div>
    </Link>
  );
}
