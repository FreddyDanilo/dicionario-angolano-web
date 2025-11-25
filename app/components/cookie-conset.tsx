"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

export function CookieConsent() {
  const { isCookieOpen, handleAcceptCookieClick } = useCookieConsent();

  if (!isCookieOpen) return null;

  return (
    <aside
      className="right-0 bottom-0 left-0 z-50 fixed p-4"
      role="region"
      aria-label="Aviso de cookies"
      aria-live="polite"
    >
      <div className="flex md:flex-row flex-col justify-between items-center gap-4 bg-white/50 shadow-lg backdrop-blur-md mx-auto p-4 border border-gray-300 rounded-xl max-w-[1080px]">
        <div className="font-medium text-sm md:text-left text-center">
          <span role="img" aria-label="Cookie">🍪</span> Utilizamos cookies para melhorar sua experiência de navegação,
          personalizar conteúdo e analisar nosso tráfego. Ao continuar
          navegando, você concorda com nossos{" "}
          <Link
            href={ROUTES.terms_of_service}
            className="font-semibold text-blue-600 hover:underline"
          >
            Termos de Serviço
          </Link>
          ,{" "}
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
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl font-semibold text-white text-sm whitespace-nowrap transition-colors cursor-pointer"
            aria-label="Aceitar todos os cookies"
          >
            Aceitar Cookies
          </button>
        </div>
      </div>
    </aside>
  );
}
