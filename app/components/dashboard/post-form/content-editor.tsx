import { useFormContext } from "react-hook-form";

export function PostContentEditor() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Resumo
        </label>
        <textarea
          {...register("resume")}
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="Breve resumo do artigo..."
        />
        {errors.resume && (
          <p className="mt-1 text-sm text-red-500">
            {errors.resume.message as string}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Conteúdo
        </label>
        <textarea
          {...register("content")}
          rows={15}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="Conteúdo markdown ou HTML..."
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-500">
            {errors.content.message as string}
          </p>
        )}
      </div>
    </>
  );
}
