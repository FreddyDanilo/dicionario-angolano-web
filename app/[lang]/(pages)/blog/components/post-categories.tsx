import { Link } from "@/shared/ui/link";
import { Color, COLORS } from "@/shared/constants/colors";
import type { Category } from "@/domains/blog/domain/entities";
import { ROUTES } from "@/shared/constants/urls";

interface Props {
  categories: Omit<Category, "id">[];
  isAlternative?: boolean;
}

export function PostCategories({ categories, isAlternative = false }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const colorConfig = COLORS[category.slug as Color] || COLORS.technology;
        return (
          <Link
            href={`${ROUTES.blog_categories}/${category.slug}`}
            aria-label={`Categoria ${category.name}`}
            title={`Ver postagens da categoria ${category.name}`}
            key={category.slug}
            className={`inline-flex w-fit items-center justify-center gap-2 rounded-xl px-4 py-2 transition-colors hover:opacity-80 ${isAlternative ? `border ${colorConfig.border} backdrop-blur-md` : colorConfig.bg}`}
          >
            <span
              className={`transition ${isAlternative ? colorConfig.text_alternative : colorConfig.text} flex items-center gap-1 font-semibold text-sm`}
            >
              {colorConfig.icon} {category.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
