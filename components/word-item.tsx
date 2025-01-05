import Link from "next/link";
import { Word } from "@/interfaces/word";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import { getAudio } from "@/data-access/get-audio";
import { ROUTES } from "@/constants/urls";

interface Props {
  item: Word;
}

export function WordItem({ item }: Props) {
  const hasAudio = getAudio({ word: item.word });
  const hasExample = item.examples;

  return (
    <Link
      href={ROUTES.word + `/${item.word}`}
      className={
        "flex items-center justify-between gap-2 rounded-md border border-gray-300 p-4 transition duration-200 hover:border-gray-500"
      }
      title={item.isSensitive ? "Palavra sensível" : ""}
    >
      <p className="flex items-center gap-2 font-bold capitalize">
        {item.word}
      </p>

      <div className="flex items-center gap-1">
        {item.isSensitive && (
          <div title="Palavra sensível" className="flex items-center gap-1">
            <TriangleAlertIcon size={16} className="text-yellow-500" />
          </div>
        )}

        {hasExample && (
          <div title="Exemplos disponíveis" className="flex items-center gap-1">
            <MessageCircleMoreIcon size={16} className="text-gray-700" />
          </div>
        )}

        {hasAudio?.audio && (
          <div title="Áudio disponível" className="flex items-center gap-1">
            <Volume2Icon size={16} className="text-gray-700" />
          </div>
        )}
      </div>
    </Link>
  );
}
