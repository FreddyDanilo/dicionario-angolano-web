"use client";

import { useEditWord } from "@/hooks/use-edit-word";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import {
  CircleCheckIcon,
  CircleXIcon,
  Loader2,
  PlusIcon,
  XIcon,
} from "lucide-react";
import { EditWord, EditWordSchema } from "@/schemas/edit-word-schema";
import { Word } from "@/interfaces/word";
import { useRouter } from "next/navigation";

interface Example {
  withKey: string;
  withoutKey: string;
  translation: string;
}

interface EditWordFormProps {
  word: Word;
}

export function EditWordForm({ word }: EditWordFormProps) {
  const router = useRouter();
  const {
    handleEditWord,
    isLoading,
    successMessage,
    errorMessage,
    clearMessages,
  } = useEditWord();
  const [means, setMeans] = useState<string[]>(word.means || [""]);
  const [englishMeanings, setEnglishMeanings] = useState<string[]>(
    word["english-meanings"] || [""],
  );
  const [examples, setExamples] = useState<Example[]>(
    word.examples && word.examples.length > 0
      ? word.examples
      : [{ withKey: "", withoutKey: "", translation: "" }],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<
    Omit<EditWord, "means" | "english-meanings" | "examples" | "originalWord">
  >({
    resolver: zodResolver(
      EditWordSchema.omit({
        means: true,
        "english-meanings": true,
        examples: true,
        originalWord: true,
      }),
    ),
    defaultValues: {
      word: word.word,
      syllables: word.syllables,
      author: word.author,
      description: word.description || "",
      "part-of-speech": word["part-of-speech"],
      audio: word.audio || "",
      isSensitive: word.isSensitive || false,
    },
  });

  const addMeaning = () => {
    setMeans([...means, ""]);
  };

  const removeMeaning = (index: number) => {
    if (means.length > 1) {
      setMeans(means.filter((_, i) => i !== index));
    }
  };

  const updateMeaning = (index: number, value: string) => {
    const newMeans = [...means];
    newMeans[index] = value;
    setMeans(newMeans);
  };

  const addEnglishMeaning = () => {
    setEnglishMeanings([...englishMeanings, ""]);
  };

  const removeEnglishMeaning = (index: number) => {
    if (englishMeanings.length > 1) {
      setEnglishMeanings(englishMeanings.filter((_, i) => i !== index));
    }
  };

  const updateEnglishMeaning = (index: number, value: string) => {
    const newEnglishMeanings = [...englishMeanings];
    newEnglishMeanings[index] = value;
    setEnglishMeanings(newEnglishMeanings);
  };

  const addExample = () => {
    setExamples([
      ...examples,
      { withKey: "", withoutKey: "", translation: "" },
    ]);
  };

  const removeExample = (index: number) => {
    if (examples.length > 1) {
      setExamples(examples.filter((_, i) => i !== index));
    }
  };

  const updateExample = (
    index: number,
    field: keyof Example,
    value: string,
  ) => {
    const newExamples = [...examples];
    newExamples[index][field] = value;
    setExamples(newExamples);
  };

  const onSubmit = async (
    data: Omit<
      EditWord,
      "means" | "english-meanings" | "examples" | "originalWord"
    >,
  ) => {
    const filteredMeans = means.filter((mean) => mean.trim() !== "");
    const filteredEnglishMeanings = englishMeanings.filter(
      (meaning) => meaning.trim() !== "",
    );
    const filteredExamples = examples.filter(
      (example) =>
        example.withKey.trim() !== "" &&
        example.withoutKey.trim() !== "" &&
        example.translation.trim() !== "",
    );

    if (filteredMeans.length === 0) {
      alert("Pelo menos um significado é obrigatório");
      return;
    }

    if (filteredEnglishMeanings.length === 0) {
      alert("Pelo menos uma tradução em inglês é obrigatória");
      return;
    }

    if (filteredExamples.length === 0) {
      alert("Pelo menos um exemplo completo é obrigatório");
      return;
    }

    if (!data.audio || data.audio.trim() === "") {
      alert("A URL do áudio é obrigatória");
      return;
    }

    const fullData: EditWord = {
      ...data,
      originalWord: word.word,
      means: filteredMeans,
      "english-meanings": filteredEnglishMeanings,
      examples: filteredExamples,
    };

    const success = await handleEditWord(fullData);
    if (success) {
      setTimeout(() => {
        router.push("/dashboard/words");
      }, 2000);
    }
  };

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        clearMessages();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, clearMessages]);

  return (
    <div className="grid gap-4">
      {successMessage && (
        <div className="flex items-center gap-2 rounded-md bg-green-50 p-4 text-green-700">
          <CircleCheckIcon className="h-5 w-5" />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 p-4 text-red-700">
          <CircleXIcon className="h-5 w-5" />
          <span className="text-sm font-medium">{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid gap-4 rounded-md border border-gray-200 bg-white p-4">
          <h3 className="text-lg font-medium text-gray-900">
            Informações Básicas
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="word"
                className="block text-sm font-medium text-gray-700"
              >
                Palavra *
              </label>
              <input
                {...register("word")}
                type="text"
                id="word"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                placeholder="Digite a palavra"
              />
              {errors.word && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.word.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="syllables"
                className="block text-sm font-medium text-gray-700"
              >
                Sílabas *
              </label>
              <input
                {...register("syllables")}
                type="text"
                id="syllables"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                placeholder="pa-la-vra"
              />
              {errors.syllables && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.syllables.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="author"
                className="block text-sm font-medium text-gray-700"
              >
                Autor *
              </label>
              <input
                {...register("author")}
                type="text"
                id="author"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                placeholder="Nome do autor"
              />
              {errors.author && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.author.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="part-of-speech"
                className="block text-sm font-medium text-gray-700"
              >
                Classe Gramatical *
              </label>
              <select
                {...register("part-of-speech")}
                id="part-of-speech"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Selecione uma classe</option>
                <option value="Substantivo">Substantivo</option>
                <option value="Adjetivo">Adjetivo</option>
                <option value="Verbo">Verbo</option>
                <option value="Advérbio">Advérbio</option>
                <option value="Preposição">Preposição</option>
                <option value="Conjunção">Conjunção</option>
                <option value="Interjeição">Interjeição</option>
                <option value="Artigo">Artigo</option>
                <option value="Pronome">Pronome</option>
                <option value="Numeral">Numeral</option>
              </select>
              {errors["part-of-speech"] && (
                <p className="mt-1 text-sm text-red-600">
                  {errors["part-of-speech"].message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700"
            >
              Descrição (Opcional)
            </label>
            <textarea
              {...register("description")}
              id="description"
              rows={3}
              className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              placeholder="Descrição adicional da palavra"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="audio"
              className="block text-sm font-medium text-gray-700"
            >
              URL do Áudio *
            </label>
            <input
              {...register("audio")}
              type="url"
              id="audio"
              className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              placeholder="https://exemplo.com/audio.mp3"
            />
            {errors.audio && (
              <p className="mt-1 text-sm text-red-600">
                {errors.audio.message}
              </p>
            )}
          </div>

          <div className="flex items-center">
            <input
              {...register("isSensitive")}
              type="checkbox"
              id="isSensitive"
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label
              htmlFor="isSensitive"
              className="ml-2 block text-sm text-gray-700"
            >
              Conteúdo sensível
            </label>
          </div>
        </div>

        <div className="grid gap-4 rounded-md border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Significados *
            </h3>
            <button
              type="button"
              onClick={addMeaning}
              className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <PlusIcon className="h-4 w-4" />
              Adicionar
            </button>
          </div>

          <div className="grid gap-4">
            {means.map((meaning, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={meaning}
                  onChange={(e) => updateMeaning(index, e.target.value)}
                  className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder={`Significado ${index + 1}`}
                  required
                />
                {means.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMeaning(index)}
                    className="flex items-center justify-center rounded-md border border-gray-300 px-4 py-2 text-gray-400 hover:text-red-500"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 rounded-md border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Traduções em Inglês *
            </h3>
            <button
              type="button"
              onClick={addEnglishMeaning}
              className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <PlusIcon className="h-4 w-4" />
              Adicionar
            </button>
          </div>

          <div className="grid gap-4">
            {englishMeanings.map((meaning, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={meaning}
                  onChange={(e) => updateEnglishMeaning(index, e.target.value)}
                  className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder={`Tradução ${index + 1}`}
                  required
                />
                {englishMeanings.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEnglishMeaning(index)}
                    className="flex items-center justify-center rounded-md border border-gray-300 px-4 py-2 text-gray-400 hover:text-red-500"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 rounded-md border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Exemplos *</h3>
            <button
              type="button"
              onClick={addExample}
              className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <PlusIcon className="h-4 w-4" />
              Adicionar
            </button>
          </div>

          <div className="grid gap-4">
            {examples.map((example, index) => (
              <div
                key={index}
                className="grid gap-4 rounded-md border border-gray-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Exemplo {index + 1}
                  </span>
                  {examples.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExample(index)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <XIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm text-gray-600">
                      Com a palavra-chave *
                    </label>
                    <input
                      type="text"
                      value={example.withKey}
                      onChange={(e) =>
                        updateExample(index, "withKey", e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      placeholder="Exemplo usando a palavra"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600">
                      Sem a palavra-chave *
                    </label>
                    <input
                      type="text"
                      value={example.withoutKey}
                      onChange={(e) =>
                        updateExample(index, "withoutKey", e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      placeholder="Exemplo substituindo a palavra"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600">
                      Tradução *
                    </label>
                    <input
                      type="text"
                      value={example.translation}
                      onChange={(e) =>
                        updateExample(index, "translation", e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      placeholder="Tradução do exemplo"
                      required
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => router.push("/dashboard/words")}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              "Salvar Alterações"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
