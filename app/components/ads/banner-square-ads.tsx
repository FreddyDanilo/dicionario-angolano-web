"use client";

import { useEffect } from "react";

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
    <div className="flex w-full min-h-[280px] justify-center overflow-hidden p-4">
      <ins
        className="adsbygoogle block w-full"
        data-ad-client="ca-pub-2085200373687174"
        data-ad-slot="8089323756"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
