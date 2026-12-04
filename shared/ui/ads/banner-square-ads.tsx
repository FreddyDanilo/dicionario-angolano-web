"use client";

import clsx from "clsx";
import { AdSlot } from "./ad-slot";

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
      slot="8089323756"
      format="auto"
      minHeight={280}
      className={clsx("py-2", className)}
    />
  );
}
