import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";

interface Props {
  page: number;
  totalPages: number;
}

export function PaginationControls({ page, totalPages }: Props) {
  if (totalPages === 1) return null;

  return (
    <div className="flex justify-between">
      {page > 1 && (
        <Link
          href={`?page=${page - 1}`}
          className="flex items-center gap-1 text-sm font-bold hover:text-gray-700"
          title={`Ir para a página ${page - 1}`}
        >
          <ArrowLeftIcon size={16} />
          Página Anterior
        </Link>
      )}

      {page < totalPages && (
        <Link
          href={`?page=${page + 1}`}
          className="flex items-center gap-1 text-sm font-bold hover:text-gray-700"
          title={`Ir para a página ${page + 1}`}
        >
          Próxima Página
          <ArrowRightIcon size={16} />
        </Link>
      )}
    </div>
  );
}
