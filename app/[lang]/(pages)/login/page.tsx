"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { loginWithGoogle } from "@/domains/users/actions/user.actions";
import { loginAsDemoUser } from "@/domains/users/actions/demo.actions";
import { isClientDemoAuthEnabled } from "@/lib/mocks/demo-mode";
import type { Role } from "@/lib/auth";
import { FlaskConical, Loader2, ShieldCheck } from "lucide-react";

/**
 * "Continue with Google" - the only way into the dashboard in production.
 *
 * Google Identity Services returns an ID token to the browser; the Server
 * Action verifies it and only lets in e-mails that already exist in `users`.
 * Nothing is created on the fly, so a Google account that was never authorised
 * cannot reach the panel.
 *
 * When running locally without Google/Firebase credentials (Local Demo Mode),
 * a one-click role selector is shown instead so contributors can explore the
 * full dashboard immediately after `git clone`.
 */

const DEMO_ROLES: { role: Role; label: string; description: string }[] = [
  { role: "SUPER_ADMIN", label: "Super Admin", description: "Acesso total (inclui utilizadores)" },
  { role: "ADMIN", label: "Admin", description: "Posts, sugestões, palavras, newsletter" },
  { role: "EDITOR", label: "Editor", description: "Palavras, revisões, newsletter" },
  { role: "AUTHOR", label: "Autor", description: "Posts e gestão de palavras" },
];

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential: string }) => void;
            auto_select?: boolean;
            cancel_on_tap_outside?: boolean;
          }) => void;
          renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

const GIS_SRC = "https://accounts.google.com/gsi/client";

export default function LoginPage() {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const demoMode = isClientDemoAuthEnabled();

  useEffect(() => {
    if (demoMode) return;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    if (!clientId) {
      setError("Login com Google não está configurado neste ambiente.");
      return;
    }

    let cancelled = false;

    const handleCredential = (response: { credential: string }) => {
      startTransition(async () => {
        const result = await loginWithGoogle(response.credential);
        if (result?.error) setError(result.error);
      });
    };

    const render = () => {
      if (cancelled || !window.google || !buttonRef.current) return;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredential,
        auto_select: false,
        cancel_on_tap_outside: false,
      });

      buttonRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(buttonRef.current, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "pill",
        width: 320,
      });
    };

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GIS_SRC}"]`);

    if (existing) {
      existing.addEventListener("load", render);
      render();
    } else {
      const script = document.createElement("script");
      script.src = GIS_SRC;
      script.async = true;
      script.defer = true;
      script.onload = render;
      script.onerror = () =>
        setError("Não foi possível carregar o login do Google. Tente novamente.");
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [demoMode]);

  const handleDemoLogin = (role: Role) => {
    setError(null);
    startTransition(async () => {
      const result = await loginAsDemoUser(role);
      if (result?.error) setError(result.error);
    });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50/30 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-300 bg-white">
        <div className="flex flex-col items-center border-b border-gray-200 bg-gray-50/30 p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
            {demoMode ? <FlaskConical size={24} className="text-amber-600" /> : <ShieldCheck size={24} />}
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            {demoMode ? "Modo Demo Local" : "Acesso Restrito"}
          </h2>
          <p className="text-center text-sm text-gray-500 italic">
            {demoMode
              ? "Escolha uma função para explorar o painel com dados simulados"
              : "Entre com a sua conta Google autorizada"}
          </p>
        </div>

        <div className="grid gap-4 p-6">
          {demoMode ? (
            <div className="grid gap-2.5">
              {DEMO_ROLES.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  disabled={pending}
                  onClick={() => handleDemoLogin(item.role)}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-left transition hover:border-amber-400 hover:bg-amber-50/60 disabled:opacity-50"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{item.label}</div>
                    <div className="text-xs text-gray-500">{item.description}</div>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800">
                    {item.role}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex justify-center">
              <div ref={buttonRef} />
            </div>
          )}

          {pending && (
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              A entrar...
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <h3 className="text-sm font-medium text-red-800">Erro ao entrar</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
          )}

          <p className="text-center text-xs text-gray-500">
            {demoMode
              ? "Nenhuma credencial externa é necessária neste modo local."
              : "Só contas previamente autorizadas têm acesso ao painel."}
          </p>
        </div>
      </div>
    </div>
  );
}
