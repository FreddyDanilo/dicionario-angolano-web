"use client";

import clsx from "clsx";
import { AdSlot } from "./ad-slot";

/** AdSense unit ids — kept in one place so they are easy to audit. */
export const AD_SLOTS = {
  horizontal: "1761193907",
  square: "8089323756",
} as const;

interface BannerHorizontalAdsProps {
  className?: string;
}

/**
 * Responsive horizontal/leaderboard slot.
 * Height is reserved so loading an ad never shifts the page (CLS).
 */
export function BannerHorizontalAds({ className }: BannerHorizontalAdsProps) {
  return (
    <AdSlot
      slot={AD_SLOTS.horizontal}
      format="auto"
      minHeight={100}
      className={clsx("py-2", className)}
    />
  );
}
