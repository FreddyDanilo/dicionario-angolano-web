import { useFormContext } from "react-hook-form";

export function MetadataFields() {
  const { register } = useFormContext();

  return (
    <>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Descrição (Opcional)
        </label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Descrição adicional sobre a palavra..."
        />
      </div>

      <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
        <input
          type="checkbox"
          id="isSensitive"
          {...register("isSensitive")}
          className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <label
          htmlFor="isSensitive"
          className="cursor-pointer text-sm font-medium text-gray-700"
        >
          Conteúdo Sensível
        </label>
      </div>
    </>
  );
}
