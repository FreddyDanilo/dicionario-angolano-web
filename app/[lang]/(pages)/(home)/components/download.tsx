"use client";

import { useLanguage } from "@/app/context/language-context";
import { Link } from "@/shared/ui/link";
import Image from "next/image";
import { URL } from "@/shared/constants/urls";

export function Download() {
  const { t, language } = useLanguage();
  const suffix = language === "pt" ? "-pt" : "-en";

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Link href={URL.google_play} target="_blank" aria-label={t("home.download.google_play")}>
        <Image
          src={`/google-play${suffix}.svg`}
          width={150}
          height={44}
          alt={t("home.download.google_play")}
          className="h-12 w-auto object-contain"
          title={t("home.download.google_play")}
        />
      </Link>

      <Link href={URL.app_store} target="_blank" aria-label={t("home.download.app_store")}>
        <Image
          src={`/apple-store${suffix}.svg`}
          width={150}
          height={44}
          alt={t("home.download.app_store")}
          className="h-12 w-auto object-contain"
          title={t("home.download.app_store")}
        />
      </Link>
    </div>
  );
}
