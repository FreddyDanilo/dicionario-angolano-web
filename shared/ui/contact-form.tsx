"use client";

import { useContactForm } from "@/shared/hooks/use-contact-form";
import { ContactFormData, contactSchema } from "@/shared/schemas/contact-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLanguage } from "@/app/context/language-context";

export function ContactForm() {
  const { handleContactFormSubmit } = useContactForm();
  const { t } = useLanguage();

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
          className="rounded-xl border border-gray-300 bg-gray-100 p-2 pl-4 text-gray-600"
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
          {t("contact.form.name_label")}
        </label>
        <input
          {...register("name")}
          id="name"
          className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 text-sm focus:ring-2 focus:ring-[#821A21] focus:outline-none"
          placeholder={t("contact.form.name_placeholder")}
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
          {t("contact.form.email_label")}
        </label>
        <input
          {...register("email")}
          id="email"
          type="email"
          className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 text-sm focus:ring-2 focus:ring-[#821A21] focus:outline-none"
          placeholder={t("contact.form.email_placeholder")}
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
          {t("contact.form.message_label")}
        </label>
        <textarea
          {...register("message")}
          id="suggestion"
          className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 text-sm focus:ring-2 focus:ring-[#821A21] focus:outline-none"
          placeholder={t("contact.form.message_placeholder")}
          rows={4}
        />
        {errors.message && (
          <span className="text-sm text-red-500">{errors.message.message}</span>
        )}
        <p className="mt-1 text-xs text-gray-500">
          {t("contact.form.message_help")}
        </p>
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#821A21] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#CF2C37] disabled:bg-[#CF2C37]/70"
      >
        {t("contact.form.submit_button")}
      </button>

      <p className="text-center text-xs text-gray-500">
        {t("contact.form.required_fields")}
      </p>
    </form>
  );
}
