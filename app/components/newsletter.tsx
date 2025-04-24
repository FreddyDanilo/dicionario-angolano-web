"use client";

import { useNewsletterForm } from "@/hooks/use-newsletter-form";
import { Loader2Icon, MailIcon } from "lucide-react";

export function Newsletter() {
  const {
    isSubscribed,
    isLoading,
    isError,
    register,
    handleSubmit,
    errors,
    handleSubscribe,
  } = useNewsletterForm();

  return (
    <div className="mx-auto max-w-[1080px] p-4">
      <div className="relative grid gap-4 rounded-lg border border-gray-300 p-8">
        <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 transform rounded-full bg-indigo-500 p-3 shadow-md">
          <MailIcon className="text-white" size={22} />
        </div>

        <h2 className="text-center text-2xl font-semibold text-gray-800">
          Newsletter
        </h2>

        <p className="max-w-xl justify-self-center text-center text-gray-700">
          Fique atualizado com as últimas novidades e lançamentos de produtos.
          Você pode cancelar a assinatura a qualquer momento.
        </p>

        {!isSubscribed ? (
          <form
            onSubmit={handleSubmit(handleSubscribe)}
            className="flex flex-col gap-2 md:flex-row"
          >
            <input
              {...register("email")}
              type="email"
              className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="Seu endereço de e-mail"
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer rounded-md bg-indigo-500 px-4 py-2 font-semibold text-white transition hover:bg-indigo-600 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              {!isLoading && "Inscrever"}
              {isLoading && <Loader2Icon size={16} className="animate-spin" />}
            </button>
          </form>
        ) : (
          <div className="text-center font-semibold text-green-700">
            Obrigado por se inscrever! 🎉
          </div>
        )}

        {isError && (
          <div className="text-center text-sm text-red-500">
            Ocorreu um erro ao realizar a assinatura.
          </div>
        )}

        <p className="text-center text-gray-700">
          Seu e-mail está seguro conosco, nós não enviamos spam.
        </p>
      </div>
    </div>
  );
}
