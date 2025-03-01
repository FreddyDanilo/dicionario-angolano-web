import Link from "next/link";
import { Color, COLORS } from "@/constants/colors";
import { ROUTES } from "@/constants/urls";
import { getBlogCategories } from "@/data-access/get-blog-categories";

export async function BlogCategories() {
  const { categories } = await getBlogCategories();

  return (
    <div className="flex flex-col gap-4 rounded-md border border-gray-300 p-4">
      <p className="text-center text-sm font-semibold text-gray-700">
        Postagens no nosso blog
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Link
            href={`${ROUTES.blog_categories}/${category.slug}`}
            key={category.slug}
            className={`flex cursor-pointer items-center gap-2 rounded-md border p-2 transition-all hover:px-3 ${COLORS[category.slug as Color].border} ${COLORS[category.slug as Color].bg} `}
          >
            <span
              className={`transition ${COLORS[category.slug as Color].text} flex items-center gap-1 text-sm`}
            >
              {COLORS[category.slug as Color].icon} {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
