import { Category } from "@prisma/client";
import { Color, COLORS } from "../../../../../constants/colors";
import { Dispatch, SetStateAction } from "react";

interface Props {
  categories: Category[];
  selectedCategories: number[];
  setSelectedCategories: Dispatch<SetStateAction<number[]>>;
}

export function FormSelectCategories({
  categories,
  setSelectedCategories,
  selectedCategories,
}: Props) {
  const toggleCategory = (categoryId: number) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <div
          key={category.id}
          onClick={() => toggleCategory(category.id)}
          className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 transition ${
            selectedCategories.includes(category.id)
              ? `${COLORS[category.slug as Color].border} ${COLORS[category.slug as Color].bg}`
              : "border-gray-300"
          }`}
        >
          <span
            className={`text-sm transition ${
              selectedCategories.includes(category.id) &&
              COLORS[category.slug as Color].text
            } flex items-center gap-1`}
          >
            {COLORS[category.slug as Color].icon} {category.name}
          </span>
        </div>
      ))}
    </div>
  );
}
