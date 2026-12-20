"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const ADSENSE_CLIENT = "ca-pub-2085200373687174";

/**
 * Routes where AdSense (including Auto Ads / Vignettes / Anchors) must never
 * load: private admin routes and the incentivized `/recompensa` mission page
 * (loading Auto Ads on an incentivized page violates AdSense policies).
 */
const AD_FREE_PREFIXES = ["/dashboard", "/login", "/recompensa"];

function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(pt|en)(?=\/|$)/, "");
}

export function AdSenseScript() {
  const pathname = usePathname() ?? "";
  const isAdFree = AD_FREE_PREFIXES.some((prefix) =>
    stripLocale(pathname).startsWith(prefix),
  );

  if (isAdFree) return null;

  return (
    <Script
      id="adsbygoogle-init"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}
