"use client";

import { Link } from "@/shared/ui/link";
import { URL } from "@/shared/constants/urls";
import { trackEvent } from "@/shared/helpers/analytics";
import Image from "next/image";
import { useLanguage } from "@/app/context/language-context";

export function Download() {
  const { language, t } = useLanguage();
  const suffix = language === "pt" ? "-pt" : "-en";

  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-gray-300 p-6">
      <p className="font-bold">{language === "en" ? "App" : "Aplicativo"}</p>

      <div className="flex flex-wrap justify-end gap-2">
        <Link
          href={URL.google_play}
          target="_blank"
          onClick={() => trackEvent("app_download_click", { store: "google_play", screen: "download_card" })}
          aria-label={language === "en" ? "Download on Google Play" : "Baixar no Google Play"}
        >
          <Image
            src={`/google-play${suffix}.svg`}
            width={150}
            height={44}
            alt="Baixar no google play"
            className="h-12 w-auto object-contain"
            title="Baixar no google play"
          />
        </Link>

        <Link
          href={URL.app_store}
          target="_blank"
          onClick={() => trackEvent("app_download_click", { store: "app_store", screen: "download_card" })}
          aria-label={language === "en" ? "Download on App Store" : "Baixar na App Store"}
        >
          <Image
            src={`/apple-store${suffix}.svg`}
            width={150}
            height={44}
            alt="Baixar na app store"
            className="h-12 w-auto object-contain"
            title="Baixar na app store"
          />
        </Link>
      </div>
    </div>
  );
}
