import { TriangleAlertIcon } from "lucide-react";

interface Props {
  isSensitive?: boolean;
}

export function WordSensitive({ isSensitive }: Props) {
  if (!isSensitive) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <TriangleAlertIcon className="h-5 w-5 text-amber-600" />
        </div>

        <div className="flex-1 space-y-2">
          <h3 className="text-sm font-semibold text-amber-800">
            Conteúdo Sensível
          </h3>

          <p className="text-sm leading-relaxed text-amber-700">
            Esta palavra pode ser sensível, ofensiva ou pejorativa. Ela pode se
            referir a partes do corpo ou funções biológicas. Recomendamos usá-la
            com cuidado e respeito, dependendo do contexto e da audiência.
          </p>
        </div>
      </div>
    </div>
  );
}
