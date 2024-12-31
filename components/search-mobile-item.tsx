import { SearchIcon } from "lucide-react";

export function SearchMobileItem() {
  return (
    <button
      className="h-11 w-11 place-items-center rounded-md bg-gray-100 hover:bg-gray-200"
      aria-label="Search"
    >
      <SearchIcon size={22} />
    </button>
  );
}
