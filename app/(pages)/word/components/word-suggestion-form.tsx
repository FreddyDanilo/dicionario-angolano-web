"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2Icon, MessageSquarePlus } from "lucide-react";
import { useSuggestionForm } from "@/hooks/use-suggestion-form";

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
    } catch (error) {
      console.log({ error });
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
        className="flex cursor-pointer items-center justify-center gap-2 self-end rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300"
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
            className="grid gap-3 rounded-md border border-gray-300 p-4"
          >
            <div className="hidden">
              <label htmlFor="word" className="font-bold">
                Palavra:
              </label>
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
              <label htmlFor="name" className="font-bold">
                Nome:
              </label>
              <input
                {...register("name")}
                id="name"
                className="rounded-md border border-gray-300 p-2"
                placeholder="Digite seu nome"
              />
              {errors.name && (
                <span className="text-sm text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className="grid gap-1">
              <label htmlFor="email" className="font-bold">
                E-mail:
              </label>
              <input
                {...register("email")}
                id="email"
                className="rounded-md border border-gray-300 p-2"
                placeholder="Digite seu e-mail"
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="grid gap-1">
              <label htmlFor="suggestion" className="font-bold">
                Sugestão:
              </label>
              <textarea
                {...register("suggestion")}
                id="suggestion"
                className="rounded-md border border-gray-300 p-2"
                placeholder="Escreva sua sugestão ou correção"
                rows={4}
              />
              {errors.suggestion && (
                <span className="text-sm text-red-500">
                  {errors.suggestion.message}
                </span>
              )}
            </div>

            {isSuccess && (
              <div className="text-center text-sm text-green-500">
                Sugestão enviada com sucesso!
              </div>
            )}

            {isError && (
              <div className="text-center text-sm text-red-500">
                Ocorreu um erro ao enviar a sugestão.
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer justify-self-end rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300"
            >
              {!isLoading && "Enviar sugestão"}
              {isLoading && <Loader2Icon size={16} className="animate-spin" />}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
