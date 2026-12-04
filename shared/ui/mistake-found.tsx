"use client";

import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { useLanguage } from "@/app/context/language-context";

export function MistakeFound() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-yellow-100">
        <div className="h-[6px] w-[6px] rounded-full bg-yellow-400" />
      </div>

      <p>
        {t("word.feedback.title")} {}{" "}
        <Link className="font-bold hover:underline" href={ROUTES.contact}>
          {t("word.feedback.report_button")} {}
        </Link>
      </p>
    </div>
  );
}
