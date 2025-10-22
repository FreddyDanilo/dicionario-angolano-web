"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function BannerSquareAds() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("adsense error:", e);
    }
  }, []);

  return (
    <div className="bg-red flex w-full justify-center overflow-hidden p-4">
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2085200373687174"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />

      <ins
        className="adsbygoogle block"
        data-ad-client="ca-pub-2085200373687174"
        data-ad-slot="8089323756"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
