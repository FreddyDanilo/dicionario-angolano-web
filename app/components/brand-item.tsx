"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { useLanguage } from "@/app/context/language-context";

export function BrandItem() {
  const { t } = useLanguage();

  return (
    <Link
      className="cursor-pointer text-sm font-bold text-gray-900 no-underline md:text-2xl"
      href={ROUTES.home}
    >
      <div className="flex items-center gap-2 md:gap-4">
        <Image
          src="/logo.png"
          width={0}
          height={0}
          alt={t("home.hero.title")}
          sizes="100vw"
          className="aspect-square w-11 rounded-md md:w-[28px]"
          title="Angolino"
        />
        <span>{t("menu.brand")}</span>
      </div>
    </Link>
  );
}
