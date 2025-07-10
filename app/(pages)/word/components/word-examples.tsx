import { MessageSquareIcon } from "lucide-react";
import { pluralize } from "@/helpers/pluralize";
import { Example } from "@/interfaces/word";

interface Props {
  examples: Example[] | undefined;
}

export function WordExamples({ examples }: Props) {
  if (!examples || examples.length === 0) return null;

  return (
    <div className="rounded-md border border-gray-200 bg-gradient-to-r from-teal-50 to-cyan-50 p-4">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <MessageSquareIcon size={18} className="text-teal-600" />
        {pluralize({ value: "Exemplo", size: examples.length })}
      </h2>

      <div className="space-y-4">
        {examples.map((example, index) => (
          <div
            key={index}
            className="rounded-md border border-teal-100 bg-white p-4"
          >
            <div className="space-y-2">
              <div className="border-l-4 border-teal-400 pl-3">
                <p className="font-semibold text-gray-800">{example.withKey}</p>
                <p className="text-gray-600">{example.withoutKey}</p>
              </div>

              {example.translation && (
                <div className="mt-3 border-l-4 border-amber-400 pl-3">
                  <p className="text-sm font-medium text-gray-600">
                    <span className="text-amber-600">🌍</span> Tradução:
                  </p>
                  <p className="font-medium text-gray-700">
                    {example.translation}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
