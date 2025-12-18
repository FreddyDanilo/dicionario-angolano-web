import { useFormContext } from "react-hook-form";

export function PostCoverImage() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">
        URL da Imagem de Capa
      </label>
      <input
        {...register("coverUrl")}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        placeholder="https://..."
      />
      {errors.coverUrl && (
        <p className="mt-1 text-sm text-red-500">
          {errors.coverUrl.message as string}
        </p>
      )}
    </div>
  );
}
