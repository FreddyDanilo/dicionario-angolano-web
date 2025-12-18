"use client";

import { useLanguage } from "@/app/context/language-context";
import Link from "next/link";
import Image from "next/image";
import { URL } from "@/constants/urls";

export function Download() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Link href={URL.google_play} target="_blank">
        <Image
          src="/google-play.png"
          width={160}
          height={30}
          alt={t("home.download.google_play")}
          sizes="100vw"
          className="rounded-xl"
          title={t("home.download.google_play")}
        />
      </Link>

      <Link href={URL.app_store} target="_blank">
        <Image
          src="/apple-store.png"
          width={160}
          height={30}
          alt={t("home.download.app_store")}
          sizes="100vw"
          className="rounded-xl"
          title={t("home.download.app_store")}
        />
      </Link>
    </div>
  );
}
