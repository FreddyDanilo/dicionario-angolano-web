import { Search } from "lucide-react";
import { useState, useEffect } from "react";

interface PostsFiltersProps {
  filterCategory: string;
  filterTitle: string;
  filterAuthor: string;
  categories: { id: number; name: string }[];
  onFilterChange: (key: string, value: string) => void;
}

export function PostsFilters({
  filterCategory,
  filterTitle,
  filterAuthor,
  categories,
  onFilterChange,
}: PostsFiltersProps) {
  const [localTitle, setLocalTitle] = useState(filterTitle);
  const [localAuthor, setLocalAuthor] = useState(filterAuthor);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localTitle !== filterTitle) {
        onFilterChange("q", localTitle);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localTitle, filterTitle, onFilterChange]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localAuthor !== filterAuthor) {
        onFilterChange("author", localAuthor);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localAuthor, filterAuthor, onFilterChange]);

  useEffect(() => {
    setLocalTitle(filterTitle);
  }, [filterTitle]);

  useEffect(() => {
    setLocalAuthor(filterAuthor);
  }, [filterAuthor]);

  return (
    <div className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
      <div className="relative w-full sm:w-64">
        <Search
          className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Buscar por título..."
          value={localTitle}
          onChange={(e) => setLocalTitle(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 text-sm transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="relative w-full sm:w-64">
        <Search
          className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Buscar por autor..."
          value={localAuthor}
          onChange={(e) => setLocalAuthor(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 text-sm transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <select
        value={filterCategory}
        onChange={(e) => onFilterChange("category", e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-auto"
      >
        <option value="all">Todas Categorias</option>
        {categories.map((cat) => (
          <option key={cat.id} value={String(cat.id)}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
