"use client";

import { useSuggestionForm } from "@/hooks/use-suggestion-form";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2Icon } from "lucide-react";
import { useState } from "react";

interface FormData {
  word: string;
  name: string;
  email: string;
  suggestion: string;
}

export function ContributionForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    handleSuggestionSubmit,
    isPending,
  } = useSuggestionForm("");

  const onSubmit = async (data: FormData) => {
    setIsSuccess(false);
    setIsError(false);

    try {
      await handleSuggestionSubmit(data);
      console.log({ data });
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.log({ error });
      setIsError(true);
    }
  };

  return (
    <div className="grid gap-4">
      <form
        key="contribution-form"
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-4 rounded-md border border-gray-300 p-4"
      >
        <div className="grid gap-1">
          <label
            htmlFor="word"
            className="block text-sm font-medium text-gray-700"
          >
            Palavra ou expressão *
          </label>
          <input
            {...register("word")}
            id="word"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
            placeholder="Ex: mwangolé"
          />
          {errors.word && (
            <span className="text-sm text-red-500">{errors.word.message}</span>
          )}
        </div>

        <div className="grid gap-1">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Seu nome *
          </label>
          <input
            {...register("name")}
            id="name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
            placeholder="Seu nome completo"
          />
          {errors.name && (
            <span className="text-sm text-red-500">{errors.name.message}</span>
          )}
        </div>

        <div className="grid gap-1">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Seu email *
          </label>
          <input
            {...register("email")}
            id="email"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
            placeholder="seu@email.com"
          />
          {errors.email && (
            <span className="text-sm text-red-500">{errors.email.message}</span>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Para receber atualizações sobre sua contribuição
          </p>
        </div>

        <div className="grid gap-1">
          <label
            htmlFor="suggestion"
            className="block text-sm font-medium text-gray-700"
          >
            Sugestão *
          </label>
          <textarea
            {...register("suggestion")}
            id="suggestion"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
            placeholder="Explique o significado da palavra, dê exemplos de uso e contexto cultural. Mínimo 10 palavras."
            rows={5}
          />
          {errors.suggestion && (
            <span className="text-sm text-red-500">
              {errors.suggestion.message}
            </span>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Inclua significado, exemplos de uso e contexto cultural (mínimo 10
            palavras)
          </p>
        </div>

        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="rounded-md border border-green-200 bg-green-50 p-3 text-center text-sm text-green-600"
            >
              Contribuição enviada com sucesso! Obrigado por ajudar a expandir
              nosso dicionário.
            </motion.div>
          )}

          {isError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="rounded-md border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600"
            >
              Erro ao enviar contribuição. Tente novamente.
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:bg-green-400"
        >
          {isPending ? (
            <Loader2Icon size={16} className="animate-spin" />
          ) : (
            "Enviar Contribuição"
          )}
        </button>

        <p className="text-center text-xs text-gray-500">
          * Campos obrigatórios
        </p>
      </form>
    </div>
  );
}
