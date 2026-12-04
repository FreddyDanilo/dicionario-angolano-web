"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, MailMinus, CheckCircle2 } from "lucide-react";
import { unsubscribeNewsletter } from "@/domains/newsletter/actions/newsletter.actions";

const schema = z.object({
  email: z.string().email("Por favor, insira um e-mail válido."),
});

type FormData = z.infer<typeof schema>;

export function UnsubscribeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const result = await unsubscribeNewsletter(data.email);
      if (result.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(result.message);
      }
    } catch (error) {
      setErrorMessage("Ocorreu um erro inesperado. Tenta novamente mais tarde.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 rounded-xl bg-emerald-50 p-6 text-center text-emerald-800">
        <CheckCircle2 size={48} className="text-emerald-500" />
        <div>
          <h3 className="text-lg font-semibold">Subscrição Cancelada</h3>
          <p className="mt-2 text-sm text-emerald-700">
            O teu e-mail foi removido permanentemente da nossa base de dados.
            Não receberás mais nenhuma comunicação nossa.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
      <div className="space-y-4 rounded-md shadow-sm">
        <div>
          <label htmlFor="email-address" className="sr-only">
            Endereço de e-mail
          </label>
          <input
            id="email-address"
            type="email"
            autoComplete="email"
            required
            className={`relative block w-full appearance-none rounded-lg border ${
              errors.email ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            } px-3 py-3 text-gray-900 placeholder-gray-500 focus:z-10 focus:outline-none sm:text-sm`}
            placeholder="O teu endereço de e-mail"
            {...register("email")}
            disabled={isSubmitting}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {errorMessage}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative flex w-full justify-center rounded-lg border border-transparent bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" size={18} />
              A remover...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <MailMinus size={18} />
              Remover permanentemente
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
