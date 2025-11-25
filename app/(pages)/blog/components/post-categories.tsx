import Link from "next/link";
import { Color, COLORS } from "@/constants/colors";
import { Category } from "@prisma/client";
import { ROUTES } from "@/constants/urls";

interface Props {
  categories: Omit<Category, "id">[];
  isAlternative?: boolean;
}

export function PostCategories({ categories, isAlternative = false }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Link
          href={`${ROUTES.blog_categories}/${category.slug}`}
          aria-label={`Categoria ${category.name}`}
          title={`Ver postagens da categoria ${category.name}`}
          key={category.slug}
          className={`flex items-center gap-2 rounded-xl border p-2 transition-all hover:px-3 ${COLORS[category.slug as Color].border} ${isAlternative ? "backdrop-blur-md" : COLORS[category.slug as Color].bg}`}
        >
          <span
            className={`transition ${isAlternative ? COLORS[category.slug as Color].text_alternative : COLORS[category.slug as Color].text} flex items-center gap-1 text-sm`}
          >
            {COLORS[category.slug as Color].icon} {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
