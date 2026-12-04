import { SortableHeader } from "@/shared/ui/table/sortable-header";
import { SortConfig } from "@/shared/hooks/use-sort";

interface PostsTableHeaderProps {
  sortField: string;
  sortOrder: "asc" | "desc";
  onSort: (field: string) => void;
}

export function PostsTableHeader({
  sortField,
  sortOrder,
  onSort,
}: PostsTableHeaderProps) {
  const currentSort = { key: sortField, direction: sortOrder } as any;
  const requestSort = (key: any) => onSort(key);

  const columns = [
    { id: "title", label: "Título" },
    { id: "authorName", label: "Autor" },
    { id: "categories", label: "Categorias" },
    { id: "createdAt", label: "Data" },
  ];

  return (
    <thead className="border-b border-gray-100 bg-gray-50/30">
      <tr>
        {columns.map((col) => (
          <SortableHeader
            key={col.id}
            label={col.label}
            sortKey={col.id}
            currentSort={currentSort}
            requestSort={requestSort}
          />
        ))}
        <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Ações
        </th>
      </tr>
    </thead>
  );
}
