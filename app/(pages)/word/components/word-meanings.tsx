import { pluralize } from "@/helpers/pluralize";
import { WordMeans } from "./word-means";

interface Props {
  meanings: string[];
}

export function WordMeanings({ meanings }: Props) {
  return (
    <div className="grid gap-2">
      <h2 className="text-lg font-bold text-gray-700">
        {pluralize({ value: "Significado", size: meanings.length })}
      </h2>

      <WordMeans means={meanings} />
    </div>
  );
}
