"use client";

import Link from "next/link";
import { URL } from "@/constants/urls";
import { useLanguage } from "@/app/context/language-context";

export function Dudopost() {
  const { t } = useLanguage();

  return (
    <aside
      className="animate-gradient flex w-full flex-col justify-between gap-4 rounded-2xl bg-linear-to-r from-[#202020] to-[#355c7d] bg-size-[150%_150%] p-8 text-center"
      aria-label={t("home.dudopost.label")}
    >
      <div>
        <span className="text-lg font-semibold text-white">
          {t("home.dudopost.title")}
        </span>

        <p className="mt-2 text-sm text-gray-100">
          {t("home.dudopost.description")}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="h-14 w-14 rounded-full bg-white bg-[url('/dudopost.png')] bg-cover"
            role="img"
            aria-label={t("home.dudopost.logo_label")}
          />
          <span className="text-base font-semibold text-white">Dudopost</span>
        </div>

        <Link
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium transition hover:bg-gray-300"
          href={URL.dudopost}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("home.dudopost.button_aria")}
        >
          {t("home.dudopost.button")}
        </Link>
      </div>
    </aside>
  );
}
