import { TriangleAlertIcon } from "lucide-react";

interface Props {
  isSensitive?: boolean;
}

export function WordSensitive({ isSensitive }: Props) {
  if (!isSensitive) return null;

  return (
    <div className="grid gap-2">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        <TriangleAlertIcon size={18} className="text-yellow-500" />
        Alerta
      </h2>

      <p className="font-bold">
        Esta palavra pode ser sensível, ofensiva ou pejorativa. Ela pode se
        referir a partes do corpo ou funções biológicas. Recomendamos usá-la com
        cuidado e respeito, dependendo do contexto e da audiência.
      </p>
    </div>
  );
}
