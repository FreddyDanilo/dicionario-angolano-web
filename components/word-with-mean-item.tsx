import Link from "next/link";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import { getAudio } from "@/data-access/get-audio";
import { ROUTES } from "@/constants/urls";
import { Mean } from "@/data-access/get-words-searched";

interface Props {
  item: Mean;
}

export function WordWithMeanItem({ item }: Props) {
  const hasAudio = getAudio({ word: item.word });
  const hasExample = item.examples;

  return (
    <Link
      href={ROUTES.word + `/${item.word}`}
      className={
        "flex items-center justify-between gap-2 rounded border border-gray-300 p-4 transition duration-200 hover:border-gray-500"
      }
      title={item.isSensitive ? "Palavra sensível" : ""}
    >
      <div>
        <p className="flex items-center gap-2 font-bold capitalize">
          {item.word}
        </p>
        <p className="text-sm font-semibold text-gray-700">{item.mean}</p>
      </div>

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
