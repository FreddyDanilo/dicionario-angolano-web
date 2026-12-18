"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hasAnchorTarget } from "@/shared/helpers/scroll-anchor";

/**
 * Keeps navigations starting at the top of the page.
 *
 * Two things live here:
 *
 * 1. A fallback for the inline scroll-restoration script in
 *    `app/[lang]/layout.tsx`, for engines without `history.scrollRestoration`
 *    (mainly Safari/iOS). It resets the position after hydration.
 * 2. The reset for client-side App Router navigations. Since Next.js 16,
 *    `<Link>` deliberately keeps the current scroll offset when the new page
 *    is already visible in the viewport. A word page's content starts below
 *    the navbar, so navigating between two word pages after a small scroll
 *    left the next word at the same offset instead of at its title.
 *
 * Back/forward navigations and real anchors (including scroll-to-text
 * fragments) keep their position.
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
  const pathname = usePathname();
  const previousPathname = useRef<string | null>(null);
  const cameFromPopState = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      cameFromPopState.current = true;
    };
    // A popstate that does not change the pathname (e.g. closing the AdSense
    // vignette with the browser back button) must not make the next click
    // navigation look like a back/forward one.
    const clearPopState = () => {
      cameFromPopState.current = false;
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pointerdown", clearPopState, true);
    window.addEventListener("keydown", clearPopState, true);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pointerdown", clearPopState, true);
      window.removeEventListener("keydown", clearPopState, true);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const isFirstRender = previousPathname.current === null;
    const pathnameChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!isFirstRender && !pathnameChanged) return;

    /*
     * A fragment that resolves to an anchor (or a scroll-to-text fragment)
     * is an explicit deep link and must keep its target. `#google_vignette`
     * is not an anchor even though it is a hash - see scroll-anchor.ts.
     */
    if (window.location.hash && hasAnchorTarget(window.location.hash)) return;

    if (isFirstRender) {
      // On a full document load, let the browser restore back/forward entries.
      if (isBackForwardNavigation()) return;
    } else if (cameFromPopState.current) {
      // Client-side back/forward: leave Next.js' scroll restoration alone.
      cameFromPopState.current = false;
      return;
    }

    const scrollToTop = () => window.scrollTo(0, 0);

    scrollToTop();
    // Safari can apply its restored offset after the first frame; a second
    // pass on the next frame makes the reset stick.
    const frame = requestAnimationFrame(scrollToTop);

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
