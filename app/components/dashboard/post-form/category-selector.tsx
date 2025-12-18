import { Category } from "@prisma/client";
import { useFormContext } from "react-hook-form";

export function PostCategorySelector({
  categories,
}: {
  categories: Category[];
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">
        Categorias
      </label>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {categories.map((category) => (
          <label
            key={category.id}
            className="flex cursor-pointer items-center space-x-2 rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
          >
            <input
              type="checkbox"
              value={category.id}
              {...register("categories", { valueAsNumber: true })}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{category.name}</span>
          </label>
        ))}
      </div>
      {errors.categories && (
        <p className="mt-1 text-sm text-red-500">
          {errors.categories.message as string}
        </p>
      )}
    </div>
  );
}
