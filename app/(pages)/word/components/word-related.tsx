import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getWordRelated } from "@/data-access/get-word-related";

interface Props {
  word: string;
}

export function WordRelated({ word }: Props) {
  const { related, totalRelated } = getWordRelated({ word });

  if (totalRelated === 0) return null;

  return (
    <div className="grid gap-2">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        Ver também
      </h2>

      <div
        className={`grid ${totalRelated === 2 && "grid-cols-2"} ${totalRelated === 3 && "grid-cols-2 gap-4 md:grid-cols-3"} ${totalRelated > 3 && "grid-cols-2 gap-4 md:grid-cols-4"}`}
      >
        {related.map((item) => (
          <Link
            href={`${ROUTES.word}/${item}`}
            className="cursor-pointer text-center font-bold capitalize hover:underline"
            key={item}
          >
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}
