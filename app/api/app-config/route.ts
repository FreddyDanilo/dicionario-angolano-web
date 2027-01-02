import { NextResponse } from "next/server";

/**
 * Remote ads configuration payload consumed by `angolino-app`
 * (`services/remote-config-sync.ts`).
 */
export interface RemoteAdsConfig {
  /** Minimum interval (ms) between two interstitial displays. */
  interstitialCooldownMs: number;
  /** Number of distinct word views between interstitial displays. */
  interstitialEveryNWords: number;
  /** Whether the 2-tier High-Floor -> All-Prices cascade is enabled. */
  enableHighFloorCascade: boolean;
  /** Timeout (ms) for a Native High-Floor request before cascading to All-Prices. */
  highFloorLoadTimeoutMs: number;
  /** Zero-based content-item positions where Native cards are injected in the words list. */
  nativePositions: number[];
  /** Seconds after a real Native impression before an unmounted slot is eligible to rotate. */
  nativeRefreshAfterImpressionSec: number;
  /** Whether completing a quiz round / tapping "Nova Rodada" can show an interstitial. */
  exercisesInterstitialEnabled: boolean;
}

/**
 * Top-level response shape returned by `GET /api/app-config`.
 */
export interface AppConfigResponse {
  /** Schema version for forward-compatible clients. */
  version: number;
  /** Remote ads configuration flags and thresholds. */
  adsConfig: RemoteAdsConfig;
}

/**
 * Default production remote ads configuration.
 *
 * Prerendered / edge-cached on Cloudflare so mobile clients fetch a tiny JSON
 * payload with zero serverless cold starts.
 */
export const DEFAULT_REMOTE_ADS_CONFIG: RemoteAdsConfig = {
  interstitialCooldownMs: 60_000,
  interstitialEveryNWords: 3,
  enableHighFloorCascade: true,
  highFloorLoadTimeoutMs: 2_200,
  nativePositions: [4, 14, 24],
  nativeRefreshAfterImpressionSec: 45,
  exercisesInterstitialEnabled: true,
};

export const dynamic = "force-static";
export const revalidate = 3600;

/**
 * Serves lightweight edge-cached mobile app configuration.
 *
 * @returns JSON {@link AppConfigResponse} with CDN cache headers.
 */
export function GET(): NextResponse<AppConfigResponse> {
  const payload: AppConfigResponse = {
    version: 1,
    adsConfig: DEFAULT_REMOTE_ADS_CONFIG,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control":
        "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
