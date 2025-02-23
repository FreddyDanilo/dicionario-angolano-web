"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

export function CookieConsent() {
  const { isCookieOpen, handleAcceptCookieClick } = useCookieConsent();

  if (!isCookieOpen) return null;

  return (
    <div className="fixed bottom-0 w-full p-4">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center justify-between gap-4 rounded-md border border-gray-300 bg-white/75 p-4 backdrop-blur-md md:flex-row">
        <div className="text-center text-sm font-bold md:text-left">
          Utilizamos cookies para melhorar sua experiência. Ao continuar
          navegando, você concorda com nossa{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-400 underline"
          >
            Política de Privacidade
          </Link>
          .
        </div>

        <button
          type="button"
          onClick={handleAcceptCookieClick}
          className="justify-self-end rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold hover:bg-gray-300"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
