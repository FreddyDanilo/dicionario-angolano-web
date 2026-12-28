"use client";

import clsx from "clsx";
import { AdSlot } from "./ad-slot";
import { AD_SLOTS } from "./banner-horizontal-ads";

interface BannerSquareAdsProps {
  className?: string;
}

/**
 * Responsive square/rectangle slot (sidebar and in-content).
 * Height is reserved so loading an ad never shifts the page (CLS).
 */
export function BannerSquareAds({ className }: BannerSquareAdsProps) {
  return (
    <AdSlot
      slot={AD_SLOTS.square}
      format="auto"
      minHeight={280}
      className={clsx("py-2", className)}
    />
  );
}
