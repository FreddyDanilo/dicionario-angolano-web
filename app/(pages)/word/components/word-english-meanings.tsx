import { pluralize } from "@/helpers/pluralize";
import { LanguagesIcon } from "lucide-react";
import { WordMeans } from "./word-means";

interface Props {
  meanings: string[];
}

export function WordEnglishMeanings({ meanings }: Props) {
  return (
    <div className="grid gap-2">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        <LanguagesIcon size={18} />
        {pluralize({
          value: "Meaning",
          size: meanings.length,
        })}{" "}
        in english
      </h2>

      <WordMeans means={meanings} />
    </div>
  );
}
