"use client";

import { useLanguage } from "@/app/context/language-context";
import { useSuggestionForm } from "@/domains/suggestions/hooks/use-suggestion-form";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2Icon } from "lucide-react";
import { useState } from "react";

interface FormData {
  word: string;
  name: string;
  email: string;
  suggestion: string;
}

/**
 * Styling matched to `shared/ui/contact-form.tsx`, the project's reference
 * form:
 *
 *  - a single `rounded-2xl border border-gray-300 p-6` card - the fields are
 *    NOT wrapped in a second bordered box,
 *  - `focus:ring-[#821A21]` on every control, not green,
 *  - a `bg-[#821A21]` submit button.
 *
 * The previous version used green focus rings and a green button (no other
 * form in the project does), and nested the fields inside an extra
 * `rounded-xl border p-4` on top of the sidebar card.
 */
const INPUT =
  "w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 text-sm focus:ring-2 focus:ring-[#821A21] focus:outline-none";
const LABEL = "block text-sm font-medium text-gray-700";

export function ContributionForm() {
  const { t } = useLanguage();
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
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch {
      setIsError(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4 rounded-2xl border border-gray-300 p-6"
    >
      <div className="grid gap-1">
        <label htmlFor="word" className={LABEL}>
          {t("contribute.form.word_label")}
        </label>
        <input
          {...register("word")}
          id="word"
          className={INPUT}
          placeholder={t("contribute.form.word_placeholder")}
        />
        {errors.word && (
          <span className="text-sm text-red-500">{errors.word.message}</span>
        )}
      </div>

      <div className="grid gap-1">
        <label htmlFor="name" className={LABEL}>
          {t("contribute.form.name_label")}
        </label>
        <input
          {...register("name")}
          id="name"
          className={INPUT}
          placeholder={t("contribute.form.name_placeholder")}
        />
        {errors.name && (
          <span className="text-sm text-red-500">{errors.name.message}</span>
        )}
      </div>

      <div className="grid gap-1">
        <label htmlFor="email" className={LABEL}>
          {t("contribute.form.email_label")}
        </label>
        <input
          {...register("email")}
          id="email"
          type="email"
          className={INPUT}
          placeholder={t("contribute.form.email_placeholder")}
        />
        {errors.email && (
          <span className="text-sm text-red-500">{errors.email.message}</span>
        )}
        <p className="mt-1 text-xs text-gray-500">
          {t("contribute.form.email_help")}
        </p>
      </div>

      <div className="grid gap-1">
        <label htmlFor="suggestion" className={LABEL}>
          {t("contribute.form.suggestion_label")}
        </label>
        <textarea
          {...register("suggestion")}
          id="suggestion"
          className={INPUT}
          placeholder={t("contribute.form.suggestion_placeholder")}
          rows={5}
        />
        {errors.suggestion && (
          <span className="text-sm text-red-500">
            {errors.suggestion.message}
          </span>
        )}
        <p className="mt-1 text-xs text-gray-500">
          {t("contribute.form.suggestion_help")}
        </p>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-gray-300 border-l-4 border-l-[#821A21] bg-gray-50 p-3 text-center text-sm text-gray-700"
            role="status"
          >
            {t("contribute.form.success_message")}
          </motion.div>
        )}

        {isError && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600"
            role="alert"
          >
            {t("contribute.form.error_message")}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#821A21] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#CF2C37] disabled:bg-[#CF2C37]/70"
      >
        {isPending ? (
          <Loader2Icon size={16} className="animate-spin" />
        ) : (
          t("contribute.form.submit_button")
        )}
      </button>

      <p className="text-center text-xs text-gray-500">
        {t("contribute.form.required_fields")}
      </p>
    </form>
  );
}
