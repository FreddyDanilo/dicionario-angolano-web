"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  /** AdSense ad unit id (`data-ad-slot`). */
  slot: string;
  format?: string;
  layout?: string;
  layoutKey?: string;
  /** Reserved height in px - prevents layout shift while the ad loads. */
  minHeight?: number;
  /** IntersectionObserver rootMargin (default 150px for high Active View). */
  rootMargin?: string;
  className?: string;
  fullWidthResponsive?: boolean;
}

/** Routes that must never show advertising. */
const AD_FREE_PREFIXES = ["/dashboard", "/login"];

/** Remove um prefixo de locale (`/pt`, `/en`) antes de comparar. */
function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(pt|en)(?=\/|$)/, "");
}

/**
 * A single AdSense slot.
 *
 * FIXES / IMPROVEMENTS over the previous implementation:
 *  1. The old components called `useEffect` AFTER a conditional `return null`,
 *     which violates the Rules of Hooks and breaks on every re-render. Hooks
 *     now always run in an unconditional order.
 *  2. Ads are pushed to `adsbygoogle` only when the slot approaches the
 *     viewport (IntersectionObserver, 400px ahead). Previously every slot on
 *     the page requested an ad immediately - wasted requests, lower viewability
 *     and a worse LCP.
 *  3. Reserved height prevents the cumulative layout shift that damages both
 *     Core Web Vitals and ad viewability scoring.
 *  4. `overflow-hidden` was removed from the container; it clipped creatives
 *     and could render ads partially invisible (a policy risk).
 *  5. Each `<ins>` is pushed exactly once, and a fresh element is created per
 *     route so client-side navigation is handled correctly.
 */
export function AdSlot({
  slot,
  format = "auto",
  layout,
  layoutKey,
  minHeight = 100,
  rootMargin = "150px 0px",
  className,
  fullWidthResponsive = true,
}: AdSlotProps) {
  const pathname = usePathname();
  const insRef = useRef<HTMLElement | null>(null);
  const pushedRef = useRef(false);

  const isProduction = process.env.NODE_ENV === "production";
  const isAdFreeRoute = AD_FREE_PREFIXES.some((prefix) =>
    stripLocale(pathname ?? "").startsWith(prefix),
  );
  const enabled = isProduction && !isAdFreeRoute && !!slot;

  useEffect(() => {
    if (!enabled) return;

    const node = insRef.current;
    if (!node) return;

    pushedRef.current = false;

    const push = () => {
      if (pushedRef.current) return;
      if (node.getAttribute("data-adsbygoogle-status")) {
        pushedRef.current = true;
        return;
      }
      if (node.getBoundingClientRect().width <= 0) return;
      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        // AdSense script not ready (or blocked). Never throw from an ad slot.
        console.warn("adsense push failed", error);
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      push();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.boundingClientRect.width > 0) {
            push();
            observer.disconnect();
            return;
          }
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, pathname, rootMargin]);

  // Development: show a visible placeholder so layout work stays accurate.
  if (!isProduction) {
    return (
      <div
        className={clsx(
          "flex w-full items-center justify-center rounded border border-dashed border-gray-300 bg-gray-50 p-4 text-xs text-gray-400",
          className,
        )}
        style={{ minHeight }}
        aria-hidden="true"
      >
        Anúncio ({slot}) - apenas em produção
      </div>
    );
  }

  if (isAdFreeRoute) return null;

  return (
    <div
      className={clsx("flex w-full justify-center", className)}
      style={{ minHeight }}
    >
      <ins
        key={`${pathname}-${slot}`}
        ref={insRef as React.RefObject<HTMLModElement>}
        className="adsbygoogle block w-full"
        style={{
          display: "block",
          minHeight,
          textAlign: layout === "in-article" ? "center" : undefined,
        }}
        data-ad-client="ca-pub-2085200373687174"
        data-ad-slot={slot}
        data-ad-format={format}
        {...(fullWidthResponsive ? { "data-full-width-responsive": "true" } : {})}
        {...(layout ? { "data-ad-layout": layout } : {})}
        {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
      />
    </div>
  );
}
