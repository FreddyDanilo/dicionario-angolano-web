import Link from "next/link";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import { ROUTES } from "@/constants/urls";
import { Mean } from "@/interfaces/word";
import { capitalizeFirst } from "@/helpers/capitalize-first";

interface Props {
  item: Mean;
}

export function WordWithMeanItem({ item }: Props) {
  const hasAudio = item.audio;
  const hasExample = item.examples;

  return (
    <Link
      href={ROUTES.word + `/${item.word}`}
      className={
        "flex items-center justify-between gap-2 rounded-md border border-gray-300 bg-blue-50 p-4 transition duration-200 hover:border-gray-500"
      }
      title={item.isSensitive ? "Palavra sensível" : ""}
    >
      <div>
        <p className="flex items-center gap-2 font-bold capitalize">
          {capitalizeFirst(item.word)}
        </p>
        <p className="text-sm font-semibold text-gray-700">
          {capitalizeFirst(item.mean)}
        </p>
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

        {hasAudio && (
          <div title="Áudio disponível" className="flex items-center gap-1">
            <Volume2Icon size={16} className="text-gray-700" />
          </div>
        )}
      </div>
    </Link>
  );
}
