"use client";

import { useNewsletterForm } from "@/domains/newsletter/hooks/use-newsletter-form";
import { Loader2Icon, MailIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";
import { NEWSLETTER_ENABLED } from "@/shared/constants/features";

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

  /*
   * The signup is paused (see `shared/constants/features.ts`). Rendering
   * nothing here — rather than removing the component from the pages — keeps
   * the switch in one place and the call sites untouched.
   *
   * NOTE: the hook runs above this guard so the hook order is identical
   * whether the feature is on or off.
   */
  if (!NEWSLETTER_ENABLED) return null;

  return (
    <div className="mx-auto mt-6 max-w-[1080px] p-4">
      <div className="relative grid gap-4 rounded-3xl bg-gray-50 p-8 pt-12">
        <div className="absolute top-[-24px] left-1/2 -translate-x-1/2 transform rounded-full bg-[#821A21] p-4">
          <MailIcon className="text-white" size={24} />
        </div>

        <h2 className="text-center text-2xl font-bold text-gray-900">
          {t("home.newsletter.title")}
        </h2>

        <p className="max-w-xl justify-self-center text-center text-gray-600">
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
              aria-label={t("home.newsletter.title")}
              disabled={isLoading}
              className="cursor-pointer rounded-xl bg-[#821A21] px-6 py-2 font-semibold text-white transition hover:bg-[#CF2C37] focus:ring-2 focus:ring-[#CF2C37] focus:outline-none"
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

        <p className="text-center text-sm text-gray-500">
          {t("home.newsletter.privacy")}
        </p>
      </div>
    </div>
  );
}
