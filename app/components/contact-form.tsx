"use client";

import { useContactForm } from "@/hooks/use-contact-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormData } from "@/schemas/contact-schema";

export function ContactForm() {
  const { handleContactFormSubmit } = useContactForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = (data: ContactFormData) => {
    handleContactFormSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-2 rounded-md border border-gray-300 p-4"
    >
      <div className="grid gap-2">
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
          <span className="text-sm text-red-500">{errors.name.message}</span>
        )}
      </div>

      <div className="grid gap-2">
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
          <span className="text-sm text-red-500">{errors.email.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="font-bold">
          Mensagem:
        </label>

        <textarea
          {...register("message")}
          id="message"
          className="rounded-md border border-gray-300 p-2"
          placeholder="Digite sua mensagem"
        />

        {errors.message && (
          <span className="text-sm text-red-500">{errors.message.message}</span>
        )}
      </div>

      <button
        type="submit"
        className="cursor-pointer justify-self-end rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300"
      >
        Enviar
      </button>
    </form>
  );
}
