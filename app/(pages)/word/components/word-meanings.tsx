import { BookIcon } from "lucide-react";
import { pluralize } from "@/helpers/pluralize";
import { WordMeans } from "./word-means";

interface Props {
  meanings: string[];
}

export function WordMeanings({ meanings }: Props) {
  return (
    <div className="rounded-md border border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50 p-4">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <BookIcon size={18} className="text-purple-600" />
        {pluralize({ value: "Significado", size: meanings.length })}
      </h2>

      <div className="rounded-md border border-purple-100 bg-white p-3">
        <WordMeans means={meanings} />
      </div>
    </div>
  );
}
