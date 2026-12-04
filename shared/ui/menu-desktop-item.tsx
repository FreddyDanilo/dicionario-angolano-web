"use client";

import { useLanguage } from "@/app/context/language-context";
import { ROUTES } from "@/shared/constants/urls";
import { Link } from "@/shared/ui/link";
import { Fragment } from "react";

export function MenuDesktopItem() {
  const { t } = useLanguage();

  return (
    <Fragment>
      <Link
        href={ROUTES.home}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100/70"
      >
        {t("menu.home")}
      </Link>

      <Link
        href={ROUTES.words}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100/70"
      >
        {t("menu.words")}
      </Link>

      <Link
        href={ROUTES.blog}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100/70"
      >
        {t("menu.blog")}
      </Link>

      <Link
        href={ROUTES.about_us}
        className="rounded-xl px-4 py-2 font-semibold transition hover:bg-gray-100/70"
      >
        {t("menu.about")}
      </Link>
    </Fragment>
  );
}
