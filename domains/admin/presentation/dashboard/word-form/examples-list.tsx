import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

export function ExamplesList() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "examples",
  });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          Exemplos de Uso
        </label>
        <button
          type="button"
          onClick={() =>
            append({ angolan: "", portuguese: "", english: "" })
          }
          className="flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100"
        >
          <Plus size={16} /> Adicionar Exemplo
        </button>
      </div>
      <div className="space-y-4">
        {fields.map((field, index) => {
          const fieldErrors = (errors.examples as any)?.[index];
          return (
            <div
              key={field.id}
              className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4 transition-all hover:border-gray-300"
            >
              <div className="flex justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase">
                  Exemplo {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="flex items-center gap-1 rounded text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                  <span className="text-xs">Remover</span>
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Português de Angola
                  </label>
                  <input
                    {...register(`examples.${index}.angolan` as const)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Ex: A minha banda é muito organizada."
                  />
                  {fieldErrors?.angolan?.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.angolan.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Português Convencional
                  </label>
                  <input
                    {...register(`examples.${index}.portuguese` as const)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Ex: A minha cidade é muito organizada."
                  />
                  {fieldErrors?.portuguese?.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.portuguese.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Tradução (Inglês)
                  </label>
                  <input
                    {...register(`examples.${index}.english` as const)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Ex: My city is very organized."
                  />
                  {fieldErrors?.english?.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.english.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {errors.examples?.message && typeof errors.examples.message === "string" && (
          <p className="text-sm text-red-500">{errors.examples.message}</p>
        )}
      </div>
    </div>
  );
}
