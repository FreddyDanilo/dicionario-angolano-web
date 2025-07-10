import { UsersIcon } from "lucide-react";

interface Props {
  authors: string[];
}

export function WordAuthors({ authors }: Props) {
  return (
    <div className="rounded-md border border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50 p-4">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-700">
        <UsersIcon size={18} className="text-green-600" />
        Créditos
      </h2>

      <div className="space-y-2">
        {authors.map((author, index) => (
          <div key={index + author} className="flex items-center gap-2">
            <span className="text-green-600">👤</span>
            <p className="font-semibold text-gray-700">{author.trim()}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-600">
        Contribuição para o Dicionário de Português de Angola
      </p>
    </div>
  );
}
