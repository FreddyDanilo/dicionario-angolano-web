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
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="Título do artigo"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {errors.title.message as string}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Slug
          </label>
          <input
            {...register("slug")}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            placeholder="url-amigavel"
          />
          {errors.slug && (
            <p className="mt-1 text-sm text-red-500">
              {errors.slug.message as string}
            </p>
          )}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Autor
          </label>
          <input
            {...register("author")}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            placeholder="Nome do autor"
          />
          {errors.author && (
            <p className="mt-1 text-sm text-red-500">
              {errors.author.message as string}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
