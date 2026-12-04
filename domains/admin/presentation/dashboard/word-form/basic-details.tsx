import { useFormContext } from "react-hook-form";

export function BasicDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Palavra
        </label>
        <input
          {...register("word")}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Ex: Banda"
        />
        {errors.word && (
          <p className="mt-1 text-sm text-red-500">
            {errors.word.message as string}
          </p>
        )}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Separação Silábica
        </label>
        <input
          {...register("syllables")}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Ex: Ban-da"
        />
        {errors.syllables && (
          <p className="mt-1 text-sm text-red-500">
            {errors.syllables.message as string}
          </p>
        )}
      </div>
    </div>
  );
}
