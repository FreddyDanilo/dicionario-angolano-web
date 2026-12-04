"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Fallback for the inline scroll-restoration script in `app/[lang]/layout.tsx`.
 *
 * That script pins the page to the top while the offset the browser restored
 * from a previous version of the page is being applied — that is what stops a
 * page from opening at the bottom. This component covers the engines the
 * script cannot help, mainly Safari/iOS, which do not implement
 * `history.scrollRestoration`, by resetting the position after hydration.
 *
 * It runs once per *document*, never on client-side navigation: Next.js
 * scrolls to the top on push navigations and the browser restores the offset
 * on back/forward, so touching it here would fight that.
 */
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function isBackForwardNavigation() {
  if (typeof performance?.getEntriesByType !== "function") return false;

  const [entry] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];

  // `"navigate"` covers a first visit and a fresh URL; `"reload"` a refresh.
  // `"back_forward"` must keep the offset the browser restored.
  return entry?.type === "back_forward";
}

export function ScrollToTop() {
  useIsomorphicLayoutEffect(() => {
    /*
     * A fragment is an explicit deep link (an in-page anchor, or the
     * `#:~:text=` fragment Google appends to some results) and must keep its
     * target.
     */
    if (window.location.hash) return;
    if (isBackForwardNavigation()) return;

    const scrollToTop = () => window.scrollTo(0, 0);

    scrollToTop();
    // Safari can apply its restored offset after the first frame; a second
    // pass on the next frame makes the reset stick.
    const frame = requestAnimationFrame(scrollToTop);

    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
