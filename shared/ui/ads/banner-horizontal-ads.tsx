"use client";

import clsx from "clsx";
import { AdSlot } from "./ad-slot";

/**
 * AdSense unit ids - kept in one place so they are easy to audit.
 * Dedicated per-position IDs can be configured via NEXT_PUBLIC_ADSENSE_SLOT_*
 * build variables without code changes, falling back to the primary slots.
 */
export const AD_SLOTS = {
  horizontal: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "1761193907",
  square: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SQUARE || "8089323756",
  sidebarSticky:
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR_STICKY || "8860556586",
  inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || "7224554638",
  multiplex: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX || "7537058590",
} as const;

interface BannerHorizontalAdsProps {
  className?: string;
  slot?: string;
  minHeight?: number;
}

/**
 * Responsive horizontal/leaderboard slot.
 * Height is reserved so loading an ad never shifts the page (CLS).
 */
export function BannerHorizontalAds({
  className,
  slot = AD_SLOTS.horizontal,
  minHeight = 100,
}: BannerHorizontalAdsProps) {
  return (
    <AdSlot
      slot={slot}
      format="auto"
      minHeight={minHeight}
      className={clsx("py-2", className)}
    />
  );
}

/**
 * High-viewability desktop sticky sidebar unit (300x600 Half-Page eligible).
 * Falls back to a compact 280px rectangle on mobile viewports.
 */
export function BannerSidebarStickyAds({ className }: { className?: string }) {
  return (
    <>
      <div className={clsx("hidden md:block", className)}>
        <AdSlot
          slot={AD_SLOTS.sidebarSticky}
          format="vertical"
          minHeight={600}
          className="py-2"
        />
      </div>
      <div className={clsx("md:hidden", className)}>
        <AdSlot
          slot={AD_SLOTS.square}
          format="auto"
          minHeight={280}
          className="py-2"
        />
      </div>
    </>
  );
}

/** Native In-Article unit for mid-content placement in blog articles. */
export function BannerInArticleAds({ className }: { className?: string }) {
  return (
    <AdSlot
      slot={AD_SLOTS.inArticle}
      format="fluid"
      layout="in-article"
      minHeight={250}
      fullWidthResponsive={false}
      className={clsx("my-4", className)}
    />
  );
}

/** Multiplex / native recommendation unit for bottom-of-page engagement. */
export function BannerMultiplexAds({ className }: { className?: string }) {
  return (
    <AdSlot
      slot={AD_SLOTS.multiplex}
      format="autorelaxed"
      minHeight={280}
      rootMargin="100px 0px"
      fullWidthResponsive={false}
      className={clsx("py-2", className)}
    />
  );
}
