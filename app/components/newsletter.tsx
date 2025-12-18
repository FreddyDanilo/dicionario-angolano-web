"use client";

import { useNewsletterForm } from "@/hooks/use-newsletter-form";
import { Loader2Icon, MailIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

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
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-[1080px] p-4">
      <div className="relative grid gap-4 rounded-2xl border border-gray-300 p-8">
        <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 transform rounded-full bg-red-600 p-3 shadow-md">
          <MailIcon className="text-white" size={22} />
        </div>

        <h2 className="text-center text-2xl font-semibold text-gray-800">
          {t("home.newsletter.title")}
        </h2>

        <p className="max-w-xl justify-self-center text-center text-gray-700">
          {t("home.newsletter.description")}
        </p>

        {!isSubscribed ? (
          <form
            onSubmit={handleSubmit(handleSubscribe)}
            className="flex flex-col gap-2 md:flex-row"
          >
            <input
              {...register("email")}
              type="email"
              className="w-full rounded-xl border border-gray-300 p-2 pl-4 focus:ring-2 focus:ring-red-500 focus:outline-none"
              placeholder={t("home.newsletter.placeholder")}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              {!isLoading && t("home.newsletter.button")}
              {isLoading && <Loader2Icon size={16} className="animate-spin" />}
            </button>
          </form>
        ) : (
          <div className="text-center font-semibold text-green-700">
            {t("home.newsletter.subscribed")}
          </div>
        )}

        {errors.email && (
          <span className="text-sm text-red-500">{errors.email.message}</span>
        )}

        {isError && (
          <div className="text-center text-sm text-red-500">
            {t("home.newsletter.error_generic")}
          </div>
        )}

        <p className="text-center text-gray-700">
          {t("home.newsletter.privacy")}
        </p>
      </div>
    </div>
  );
}
