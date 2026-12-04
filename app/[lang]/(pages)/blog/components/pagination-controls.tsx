import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Link } from "@/shared/ui/link";

interface Props {
  page: number;
  totalPages: number;
  baseUrl: string;
}

export function PaginationControls({ page, totalPages, baseUrl }: Props) {
  if (totalPages === 1) return null;

  return (
    <div className="flex justify-between w-full">
      {page > 1 ? (
        <Link
          href={page - 1 === 1 ? baseUrl : `${baseUrl}/page/${page - 1}`}
          className="flex items-center gap-1 text-sm font-bold hover:text-gray-700"
          title={`Ir para a página ${page - 1}`}
        >
          <ArrowLeftIcon size={16} />
          Página Anterior
        </Link>
      ) : (
        <div />
      )}

      {page < totalPages && (
        <Link
          href={`${baseUrl}/page/${page + 1}`}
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
