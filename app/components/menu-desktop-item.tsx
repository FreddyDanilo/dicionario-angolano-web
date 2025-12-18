"use client";

import { useLanguage } from "@/app/context/language-context";
import { ROUTES } from "@/constants/urls";
import Link from "next/link";
import { Fragment } from "react";

export function MenuDesktopItem() {
  const { t } = useLanguage();

  return (
    <Fragment>
      <Link
        href={ROUTES.home}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        {t("menu.home")}
      </Link>

      <Link
        href={ROUTES.words}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        {t("menu.words")}
      </Link>

      <Link
        href={ROUTES.about_us}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        {t("menu.about")}
      </Link>

      <Link
        href={ROUTES.contact}
        className="rounded-xl px-4 py-2 font-semibold hover:bg-gray-100"
      >
        {t("menu.contact")}
      </Link>
    </Fragment>
  );
}
