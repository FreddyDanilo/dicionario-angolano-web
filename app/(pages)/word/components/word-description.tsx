import { FileText } from "lucide-react";

interface Props {
  description: string;
}

export function WordDescription({ description }: Props) {
  return (
    <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-700">
        <FileText size={18} className="text-gray-600" />
        Descrição
      </h2>
      <p className="leading-relaxed text-gray-700">{description}</p>
    </div>
  );
}
