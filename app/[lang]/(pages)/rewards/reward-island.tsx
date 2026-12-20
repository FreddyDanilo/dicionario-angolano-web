"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Star } from "lucide-react";
import type { RewardCopy } from "@/shared/constants/i18n/rewards";

export default function RewardIsland({
  t,
  sid,
  startedAt,
  minSeconds,
  minVisibleMs,
  visibleMs,
  returnUrl,
}: {
  t: RewardCopy;
  sid: string;
  startedAt: number | null;
  minSeconds: number;
  minVisibleMs: number;
  visibleMs: number;
  returnUrl: string;
}) {
  const minMs = minSeconds * 1000;
  const [phase, setPhase] = useState<"idle" | "running" | "done" | "error">(
    startedAt ? "running" : "idle",
  );
  const [remainingMs, setRemainingMs] = useState<number>(() => {
    if (!startedAt) return minMs;
    // Same rule as the server: both the wall clock and the visible time count.
    return Math.max(minMs - (Date.now() - startedAt), minVisibleMs - visibleMs, 0);
  });
  const [stars, setStars] = useState<number | null>(null);
  const [capped, setCapped] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState(returnUrl);

  const tabIdRef = useRef("");
  const lastTickRef = useRef(0);
  const completingRef = useRef(false);

  /**
   * "Presente" = separador visível **e** janela com foco. O `visibilityState`
   * sozinho continua "visible" com outra app por cima; o foco apanha isso.
   */
  const isPresent = useCallback(
    () => document.visibilityState === "visible" && document.hasFocus(),
    [],
  );

  useEffect(() => {
    const key = `dp_reward_tab_${sid}`;
    let v = sessionStorage.getItem(key);
    if (!v) {
      v = crypto.randomUUID();
      sessionStorage.setItem(key, v);
    }
    tabIdRef.current = v;
    lastTickRef.current = performance.now();
  }, [sid]);

  /** Sincroniza o tempo visível. Devolve os ms restantes do servidor, ou null se falhou. */
  const heartbeat = useCallback(async (): Promise<number | null> => {
    const present = isPresent();
    const now = performance.now();
    const delta = present
      ? Math.max(0, Math.min(30000, now - lastTickRef.current))
      : 0;
    lastTickRef.current = now;
    try {
      const res = await fetch("/api/reward/heartbeat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tabId: tabIdRef.current,
          visibleMsDelta: Math.round(delta),
          visibilityState: present ? "visible" : "hidden",
        }),
      });
      const data: any = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        if (typeof data.remainingMs === "number") {
          const remaining = Math.max(0, data.remainingMs);
          setRemainingMs(remaining);
          return remaining;
        }
        return 0;
      }
      if (res.status === 410 || res.status === 401) {
        setPhase("error");
        setMessage(t.expiredBody);
      }
      return null;
    } catch {
      return null;
    }
  }, [sid, t.expiredBody, isPresent]);

  /** Passo final. Devolve "done", "retry" (ainda não dá / falha passageira) ou "fatal". */
  const complete = useCallback(async (): Promise<"done" | "retry" | "fatal"> => {
    if (completingRef.current) return "retry";
    completingRef.current = true;
    try {
      const present = isPresent();
      const now = performance.now();
      const delta = present
        ? Math.max(0, Math.min(30000, now - lastTickRef.current))
        : 0;
      lastTickRef.current = now;
      const res = await fetch("/api/reward/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tabId: tabIdRef.current,
          finalVisibleMsDelta: Math.round(delta),
          visibilityState: present ? "visible" : "hidden",
        }),
      });
      const data: any = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStars(Number(data.stars ?? 0));
        setCapped(data.credited !== true);
        setRedirectUrl(
          typeof data.returnUrl === "string" && data.returnUrl ? data.returnUrl : returnUrl,
        );
        setPhase("done");
        return "done";
      }
      if (data.error === "too_early" || data.error === "not_started") {
        return "retry"; // o servidor é a autoridade; o heartbeat sincroniza
      }
      if (res.status === 410 || res.status === 401) {
        setPhase("error");
        setMessage(t.expiredBody);
        return "fatal";
      }
      return "retry";
    } catch {
      return "retry";
    } finally {
      completingRef.current = false;
    }
  }, [returnUrl, t.expiredBody, isPresent]);

  const start = useCallback(async () => {
    setPhase("running");
    await heartbeat();
  }, [heartbeat]);

  // Relógio local: só anda com o separador/janela realmente à frente.
  useEffect(() => {
    if (phase !== "running") return;
    const iv = setInterval(() => {
      if (!isPresent()) return;
      setRemainingMs((r) => Math.max(0, r - 1000));
    }, 1000);
    return () => clearInterval(iv);
  }, [phase, isPresent]);

  // A 0:00 sincroniza o tempo visível primeiro e só depois confirma. Chamar
  // complete() a cada segundo reiniciava o delta visível, o servidor descartava-o
  // em `too_early` e a missão nunca fechava.
  useEffect(() => {
    if (phase !== "running" || remainingMs > 0) return;
    let cancelled = false;
    let timer: number | undefined;
    let attempts = 0;

    const attempt = async () => {
      if (cancelled) return;
      attempts += 1;
      if (attempts > 12) {
        setPhase("error");
        setMessage(t.failedBody);
        return;
      }
      setSyncing(true);
      const remaining = await heartbeat();
      if (cancelled) return;
      if (remaining === null) {
        timer = window.setTimeout(() => void attempt(), 5000);
        return;
      }
      if (remaining > 0) return; // o relógio retoma o valor do servidor
      const result = await complete();
      if (cancelled || result !== "retry") return;
      timer = window.setTimeout(() => void attempt(), 5000);
    };

    void attempt();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      setSyncing(false);
    };
  }, [phase, remainingMs, heartbeat, complete, t.failedBody]);

  // Volta ao DudoPost sozinho, com ou sem estrela creditada (inclui o limite).
  useEffect(() => {
    if (phase !== "done") return;
    const timer = window.setTimeout(() => window.location.replace(redirectUrl), 5000);
    return () => window.clearTimeout(timer);
  }, [phase, redirectUrl]);

  useEffect(() => {
    if (phase !== "running") return;
    const beat = () => {
      if (isPresent()) {
        void heartbeat();
      } else {
        lastTickRef.current = performance.now();
      }
    };
    const iv = window.setInterval(beat, 15000);
    const onPresence = () => {
      lastTickRef.current = performance.now();
      if (isPresent()) void heartbeat();
    };
    document.addEventListener("visibilitychange", onPresence);
    window.addEventListener("focus", onPresence);
    window.addEventListener("blur", onPresence);
    return () => {
      window.clearInterval(iv);
      document.removeEventListener("visibilitychange", onPresence);
      window.removeEventListener("focus", onPresence);
      window.removeEventListener("blur", onPresence);
    };
  }, [phase, heartbeat, isPresent]);

  const mm = Math.floor(remainingMs / 60000);
  const ss = Math.floor((remainingMs % 60000) / 1000);
  const clock = `${mm}:${String(ss).padStart(2, "0")}`;

  if (phase === "done") {
    return (
      <section className="rounded-3xl bg-gray-50 p-6 text-center">
        <Star size={28} className="mx-auto fill-[#F2C94C] text-[#F2C94C]" />
        <p className="mt-2 text-lg font-semibold text-gray-900">
          {capped ? t.doneCap : `${t.done} ${stars ?? 0}/20`}
        </p>
        <a
          href={redirectUrl}
          className="mt-4 inline-block rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.back}
        </a>
        <p className="mt-2 text-xs text-gray-500">{t.autoBack}</p>
      </section>
    );
  }

  if (phase === "error") {
    return (
      <section className="rounded-3xl bg-gray-50 p-6 text-center">
        <p className="text-sm text-gray-700">{message ?? t.expiredBody}</p>
        <a
          href={process.env.NEXT_PUBLIC_DUDOPOST_APP_URL || "https://dudopost.app"}
          className="mt-4 inline-block rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.back}
        </a>
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-gray-50 p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
            <Star size={20} className="fill-[#F2C94C] text-[#F2C94C]" />
            {t.title}
          </h2>
          <p className="mt-1 text-sm text-gray-600">{t.subtitle}</p>
        </div>
        {phase === "running" ? (
          <span className="font-mono text-2xl font-semibold text-gray-900">
            {syncing ? t.syncing : clock}
          </span>
        ) : null}
      </div>

      {phase === "idle" ? (
        <button
          onClick={() => void start()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Play size={16} /> {t.start}
        </button>
      ) : (
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-[#F2C94C] transition-[width] duration-1000"
              style={{
                width: `${Math.max(0, Math.min(100, 100 - (remainingMs / minMs) * 100))}%`,
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
