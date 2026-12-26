"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type ParamValue = string | number | boolean | undefined | null;

function sanitizeParams(params: Record<string, ParamValue>): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [rawKey, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const key = rawKey.slice(0, 40);
    if (typeof value === "string") {
      clean[key] = value.slice(0, 100);
    } else if (typeof value === "number" || typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

/** Sends a sanitized GA4 event via gtag when available in the browser. */
export function trackEvent(name: string, params: Record<string, ParamValue> = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, sanitizeParams(params));
  } catch {
    /** Analytics must never interrupt user interactions. */
  }
}

/** Updates GA4 user-scoped properties via gtag when available in the browser. */
export function setAnalyticsUserProperties(properties: Record<string, string>): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("set", "user_properties", sanitizeParams(properties));
  } catch {
    /** Ignored on purpose. */
  }
}
