import { pluralize } from "@/helpers/pluralize";
import { LanguagesIcon } from "lucide-react";
import { WordMeans } from "./word-means";

interface Props {
  meanings: string[];
}

export function WordEnglishMeanings({ meanings }: Props) {
  if (meanings.length === 0) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <LanguagesIcon size={18} className="text-amber-600" />
        {pluralize({
          value: "Meaning",
          size: meanings.length,
        })}{" "}
        in English
      </h2>

      <div className="rounded-lg border border-amber-100 bg-white p-3">
        <WordMeans means={meanings} />
      </div>
    </div>
  );
}
