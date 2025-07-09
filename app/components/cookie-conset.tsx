"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

export function CookieConsent() {
  const { isCookieOpen, handleAcceptCookieClick } = useCookieConsent();

  if (!isCookieOpen) return null;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-50 p-4">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center justify-between gap-4 rounded-md border border-gray-300 bg-white/50 p-4 shadow-lg backdrop-blur-md md:flex-row">
        <div className="text-center text-sm font-medium md:text-left">
          🍪 Utilizamos cookies para melhorar sua experiência de navegação,
          personalizar conteúdo e analisar nosso tráfego. Ao continuar
          navegando, você concorda com nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="font-semibold text-blue-600 hover:underline"
          >
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link
            href={ROUTES.cookie_policy}
            className="font-semibold text-blue-600 hover:underline"
          >
            Política de Cookies
          </Link>
          .
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleAcceptCookieClick}
            className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-700"
          >
            Aceitar Cookies
          </button>
        </div>
      </div>
    </div>
  );
}
