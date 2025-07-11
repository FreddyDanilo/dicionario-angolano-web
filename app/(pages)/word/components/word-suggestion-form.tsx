"use client";

import { useSuggestionForm } from "@/hooks/use-suggestion-form";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2Icon, MessageSquarePlus } from "lucide-react";
import { useState } from "react";

interface Props {
  word: string;
}

interface FormData {
  word: string;
  name: string;
  email: string;
  suggestion: string;
}

export function WordSuggestionForm({ word }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    handleSuggestionSubmit,
    reset,
  } = useSuggestionForm(word);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      await handleSuggestionSubmit(data);
      reset();

      setIsSuccess(true);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }
  };

  return (
    <div className="grid gap-4">
      <button
        onClick={() => setShowForm((prev) => !prev)}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-200 bg-gray-100 p-2 text-sm font-semibold transition hover:bg-gray-200"
      >
        <MessageSquarePlus className="h-4 w-4" />
        {showForm ? "Cancelar sugestão" : "Fazer sugestão"}
      </button>

      <AnimatePresence>
        {showForm && (
          <motion.form
            key="suggestion-form"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-4 rounded-md border border-gray-300 p-4"
          >
            <div className="hidden">
              <input
                {...register("word")}
                id="word"
                disabled
                className="rounded-md border border-gray-300 bg-gray-100 p-2 text-gray-600"
              />
              {errors.word && (
                <span className="text-sm text-red-500">
                  {errors.word.message}
                </span>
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
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Seu nome completo"
              />
              {errors.name && (
                <span className="text-sm text-red-500">
                  {errors.name.message}
                </span>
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
                type="email"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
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
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Escreva sua sugestão ou correção para melhorar a definição"
                rows={4}
              />
              {errors.suggestion && (
                <span className="text-sm text-red-500">
                  {errors.suggestion.message}
                </span>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Ajude-nos a melhorar a definição ou adicione informações
                relevantes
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
                  Sugestão enviada com sucesso! Obrigado por nos ajudar a
                  melhorar.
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
                  Erro ao enviar sugestão. Tente novamente.
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
            >
              {isLoading ? (
                <Loader2Icon size={16} className="animate-spin" />
              ) : (
                "Enviar Sugestão"
              )}
            </button>

            <p className="text-center text-xs text-gray-500">
              * Campos obrigatórios
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
