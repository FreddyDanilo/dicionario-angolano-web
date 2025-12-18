import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

export function ExamplesList() {
  const { control, register } = useFormContext();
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
            append({ withKey: "", withoutKey: "", translation: "" })
          }
          className="flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100"
        >
          <Plus size={16} /> Adicionar Exemplo
        </button>
      </div>
      <div className="space-y-4">
        {fields.map((field, index) => (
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
                  {...register(`examples.${index}.withKey` as const, {
                    required: true,
                  })}
                  className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="Ex: A minha banda é muito organizada."
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  Português Convencional
                </label>
                <input
                  {...register(`examples.${index}.withoutKey` as const, {
                    required: true,
                  })}
                  className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="Ex: A minha cidade é muito organizada."
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  Tradução (Inglês)
                </label>
                <input
                  {...register(`examples.${index}.translation` as const, {
                    required: true,
                  })}
                  className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="Ex: My city is very organized."
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
