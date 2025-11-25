"use client";

import { useContactForm } from "@/hooks/use-contact-form";
import { ContactFormData, contactSchema } from "@/schemas/contact-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function ContactForm() {
  const { handleContactFormSubmit } = useContactForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = handleContactFormSubmit;

  return (
    <form
      key="suggestion-form"
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4 rounded-2xl border border-gray-300 p-6"
    >
      <div className="hidden">
        <input
          {...register("name")}
          id="word"
          disabled
          className="rounded-xl border border-gray-300 bg-gray-100 p-2 text-gray-600 pl-4"
        />
        {errors.name && (
          <span className="text-sm text-red-500">{errors.name.message}</span>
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
          className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
          type="email"
          className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-2 pl-4 focus:ring-blue-500 focus:outline-none"
          placeholder="seu@email.com"
        />
        {errors.email && (
          <span className="text-sm text-red-500">{errors.email.message}</span>
        )}
      </div>

      <div className="grid gap-1">
        <label
          htmlFor="suggestion"
          className="block text-sm font-medium text-gray-700"
        >
          Mensagem *
        </label>
        <textarea
          {...register("message")}
          id="suggestion"
          className="pl-4 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Escreva sua sugestão ou correção para melhorar a definição"
          rows={4}
        />
        {errors.message && (
          <span className="text-sm text-red-500">{errors.message.message}</span>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Ajude-nos a melhorar a definição ou adicione informações relevantes
        </p>
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
      >
        Enviar Sugestão
      </button>

      <p className="text-center text-xs text-gray-500">* Campos obrigatórios</p>
    </form>
  );
}
