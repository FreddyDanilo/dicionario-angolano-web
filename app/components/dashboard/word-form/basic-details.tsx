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
          {...register("word", { required: "Campo obrigatório" })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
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
          {...register("syllables", { required: "Campo obrigatório" })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="Ex: Ban-da"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Autor
        </label>
        <input
          {...register("author", { required: "Campo obrigatório" })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="Nome do autor"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Classe Gramatical
        </label>
        <select
          {...register("partOfSpeech", { required: "Campo obrigatório" })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Selecione...</option>
          <option value="Substantivo">Substantivo</option>
          <option value="Verbo">Verbo</option>
          <option value="Adjetivo">Adjetivo</option>
          <option value="Advérbio">Advérbio</option>
          <option value="Expressão idiomática">Expressão idiomática</option>
          <option value="Interjeição">Interjeição</option>
        </select>
      </div>
    </div>
  );
}
