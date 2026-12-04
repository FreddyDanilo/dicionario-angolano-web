import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

export function MeaningsList() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "meanings",
  });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          Significados
        </label>
        <button
          type="button"
          onClick={() => append({ value: "" })}
          className="flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100"
        >
          <Plus size={16} /> Adicionar
        </button>
      </div>
      <div className="space-y-3">
        {fields.map((field, index) => {
          const fieldError = (errors.meanings as any)?.[index]?.value?.message;
          return (
            <div key={field.id}>
              <div className="flex gap-2">
                <input
                  {...register(`meanings.${index}.value`)}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder={`Significado ${index + 1}`}
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-lg border border-gray-200 p-2 text-gray-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              {fieldError && (
                <p className="mt-1 text-sm text-red-500">{fieldError}</p>
              )}
            </div>
          );
        })}
        {errors.meanings?.message && typeof errors.meanings.message === "string" && (
          <p className="text-sm text-red-500">{errors.meanings.message}</p>
        )}
      </div>
    </div>
  );
}
