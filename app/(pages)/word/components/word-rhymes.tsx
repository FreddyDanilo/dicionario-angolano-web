import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getWordRhymes } from "@/data-access/get-word-rhymes";
import { MusicIcon } from "lucide-react";

interface Props {
  word: string;
}

export function WordRhymes({ word }: Props) {
  const { rhymes, totalRhymes } = getWordRhymes({ word });

  if (totalRhymes === 0) return null;

  return (
    <div className="grid gap-2">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        <MusicIcon size={18} />
        Rimas com {word}
      </h2>

      <div
        className={`grid ${totalRhymes === 2 && "grid-cols-2"} ${totalRhymes === 3 && "grid-cols-2 gap-4 md:grid-cols-3"} ${totalRhymes > 3 && "grid-cols-2 gap-4 md:grid-cols-4"}`}
      >
        {rhymes.map((item) => (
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
