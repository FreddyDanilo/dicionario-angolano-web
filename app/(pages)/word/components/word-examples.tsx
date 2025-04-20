import { pluralize } from "@/helpers/pluralize";
import { Example } from "@/interfaces/word";

interface Props {
  examples: Example[] | undefined;
}

export function WordExamples({ examples }: Props) {
  if (!examples) return null;

  return (
    <div className="grid gap-2">
      <h2 className="text-lg font-bold text-gray-700">
        {pluralize({ value: "Exemplo", size: examples.length })}
      </h2>

      <div className="grid gap-2 pl-2">
        {examples.map((example, index) => (
          <div key={index}>
            <div className="border-l-2 border-l-gray-300 pl-2">
              <p className="font-bold">{example.withKey}</p>
              <p className="font-bold">{example.withoutKey}</p>
            </div>

            {example.translation && (
              <div className="border-l-2 border-l-yellow-300 pl-2">
                <p className="font-bold">{example.translation}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
