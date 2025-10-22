"use client";

import { useEffect } from "react";
import clsx from "clsx";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface BannerHorizontalAdsProps {
  className?: string;
}

export function BannerHorizontalAds({ className }: BannerHorizontalAdsProps) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("adsense error:", e);
    }
  }, []);

  return (
    <div
      className={clsx(
        "flex w-full justify-center overflow-hidden p-4",
        className,
      )}
    >
      <ins
        className="adsbygoogle block w-full"
        data-ad-client="ca-pub-2085200373687174"
        data-ad-slot="1761193907"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  );
}
