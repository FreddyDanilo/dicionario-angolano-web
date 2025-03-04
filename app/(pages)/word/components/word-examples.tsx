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
          <div key={index} className="flex">
            <div className="mr-2 h-full w-[2px] rounded-full bg-gray-300" />

            <div>
              <p className="font-bold">{example.withKey}</p>
              <p className="font-bold">{example.withoutKey}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
