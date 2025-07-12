import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getWordRelated } from "@/data-access/get-word-related";
import { LinkIcon } from "lucide-react";
import { capitalizeFirst } from "@/helpers/capitalize-first";

interface Props {
  word: string;
}

export function WordRelated({ word }: Props) {
  const { related, totalRelated } = getWordRelated({ word });

  if (totalRelated === 0) return null;

  return (
    <div className="rounded-md border border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-4">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <LinkIcon size={18} className="text-indigo-600" />
        Ver também
      </h2>

      <div className="rounded-md border border-indigo-100 bg-white p-3">
        <div
          className={`grid gap-2 ${
            totalRelated === 2
              ? "grid-cols-2"
              : totalRelated === 3
                ? "grid-cols-2 md:grid-cols-3"
                : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          }`}
        >
          {related.map((item) => (
            <Link
              href={`${ROUTES.word}/${item}`}
              className="flex items-center justify-center rounded-md bg-indigo-50 p-2 text-center font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 hover:text-indigo-800"
              key={item}
            >
              {capitalizeFirst(item)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
