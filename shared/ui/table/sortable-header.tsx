import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { SortConfig } from "@/shared/hooks/use-sort";

interface SortableHeaderProps<T> {
  label: string;
  sortKey: keyof T;
  currentSort: SortConfig<T>;
  requestSort: (key: keyof T) => void;
  className?: string;
}

export function SortableHeader<T>({ 
  label, 
  sortKey, 
  currentSort, 
  requestSort,
  className = "px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase cursor-pointer hover:bg-gray-100/50 transition-colors select-none whitespace-nowrap"
}: SortableHeaderProps<T>) {
  const isActive = currentSort?.key === sortKey;

  return (
    <th 
      className={className}
      onClick={() => requestSort(sortKey)}
    >
      <div className="flex items-center gap-1.5">
        {label}
        <span className="flex flex-col text-gray-400">
          {isActive ? (
            currentSort.direction === "asc" ? (
              <ChevronUp size={14} className="text-gray-900" />
            ) : (
              <ChevronDown size={14} className="text-gray-900" />
            )
          ) : (
            <ChevronsUpDown size={14} className="opacity-40" />
          )}
        </span>
      </div>
    </th>
  );
}
