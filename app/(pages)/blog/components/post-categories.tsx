import Link from "next/link";
import { Color, COLORS } from "@/constants/colors";
import { Category } from "@prisma/client";
import { ROUTES } from "@/constants/urls";

interface Props {
  categories: Omit<Category, "id">[];
}

export function PostCategories({ categories }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Link
          href={`${ROUTES.category}/${category.slug}`}
          aria-label={`Categoria ${category.name}`}
          key={category.slug}
          className={`flex items-center gap-2 rounded-md border px-3 py-2 ${COLORS[category.slug as Color].border} ${COLORS[category.slug as Color].bg} }`}
        >
          <span
            className={`transition ${COLORS[category.slug as Color].text} flex items-center gap-1 text-sm`}
          >
            {COLORS[category.slug as Color].icon} {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
