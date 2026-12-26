import { Link } from "@/shared/ui/link";
import { getWord } from "@/domains/dictionary/data-access/word.queries";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";

interface Props {
  means: string[];
}

export function WordMeans({ means }: Props) {
  const resolveExactEntryLink = (segment: string) => {
    const cleaned = segment.trim().replace(/[.!?]+$/, "").trim();
    if (!cleaned || cleaned.split(/\s+/).length > 4) return null;
    const result = getWord({ word: cleaned });
    if (result.word) return `/word/${result.word.word}`;
    return null;
  };

  if (means.length === 0) return null;

  return (
    <div className="grid gap-2 pl-4">
      {means.map((mean, index) => {
        const normalized = capitalizeFirst(mean.trim());
        // Split on semicolons (or commas) ONLY to turn standalone dictionary terms into links,
        // without ever uppercasing mid-sentence clauses or inserting double spaces.
        const parts = normalized.split(/([;,]\s*)/);
        return (
          <p key={`${index}-${normalized}`} className="font-bold">
            {index + 1}.{" "}
            {parts.map((part, i) => {
              if (/^[;,]\s*$/.test(part)) {
                return <span key={i}>{part}</span>;
              }
              const href = resolveExactEntryLink(part);
              if (!href) {
                return <span key={i}>{part}</span>;
              }
              const trailingPunctMatch = part.match(/([.!?]+)$/);
              const trailingPunct = trailingPunctMatch ? trailingPunctMatch[1] : "";
              const label = trailingPunct ? part.slice(0, -trailingPunct.length) : part;
              return (
                <span key={i}>
                  <Link href={href} className="cursor-pointer hover:underline">
                    {label}
                  </Link>
                  {trailingPunct}
                </span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
