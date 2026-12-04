import { useFormContext } from "react-hook-form";

export function PostGeneralInfo() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Título
        </label>
        <input
          {...register("title")}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Título do artigo"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {errors.title.message as string}
          </p>
        )}
      </div>
    </>
  );
}
