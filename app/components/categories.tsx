import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getCategories } from "@/data-access/get-categories";

interface Props {
  current?: string;
}

export function Categories({ current }: Props) {
  const { categories } = getCategories();

  return (
    <div className="flex gap-1 overflow-x-auto px-4 pt-4" id="scrollbar-hidden">
      {categories.map((category, index) => (
        <Link
          href={ROUTES.category + `/${category}`}
          key={category + index}
          className={`flex aspect-square min-w-[44px] flex-1 items-center justify-center rounded-full border border-gray-300 text-sm font-semibold text-gray-700 uppercase transition hover:border-gray-500 md:min-w-fit ${
            category === current ? "bg-gray-100" : ""
          }`}
          title={`Ver palavras que iniciam com ${category.toUpperCase()}`}
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
