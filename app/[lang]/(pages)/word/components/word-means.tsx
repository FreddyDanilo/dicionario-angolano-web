import { Link } from "@/shared/ui/link";
import { getWord } from "@/domains/dictionary/data-access/word.queries";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";

interface Props {
  means: string[];
}

export function WordMeans({ means }: Props) {
  const checkLink = (item: string) => {
    const selected = item.split(",")[0].trim();
    const result = getWord({ word: selected });
    if (result.word) return `/word/${result.word.word}`;
    return null;
  };

  if (means.length === 0) return null;

  return (
    <div className="grid gap-2 pl-4">
      {means.map((mean, index) => (
        <p key={index + mean} className="font-bold">
          {index + 1}.{" "}
          {mean.split(",").map((item, i, array) =>
            checkLink(item) ? (
              <span key={item + i}>
                <Link
                  href={checkLink(item)!}
                  className="cursor-pointer hover:underline"
                >
                  {capitalizeFirst(item)}
                </Link>
                {i + 1 !== array.length ? ", " : ""}
              </span>
            ) : (
              <span key={item + i} className=" ">
                {capitalizeFirst(item) + (i + 1 !== array.length ? ", " : "")}
              </span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}
