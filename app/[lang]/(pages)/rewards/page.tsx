import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { rewardBridge } from "@/lib/reward-bridge";
import { REWARD_COOKIE, parseRewardCookie } from "@/lib/reward-cookie";
import { rewards as rewardsPt } from "@/shared/constants/i18n/pt/rewards";
import { rewards as rewardsEn } from "@/shared/constants/i18n/en/rewards";
import {
  BannerHorizontalAds,
  BannerMultiplexAds,
  BannerSidebarStickyAds,
} from "@/shared/ui/ads/banner-horizontal-ads";
import MissionContent from "./mission-content";
import RewardIsland from "./reward-island";
import RewardError from "./reward-error";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Recompensa",
  robots: { index: false, follow: false, nocache: true },
};

type StatusView = {
  ok: boolean;
  status: string;
  startedAt: number | null;
  minSeconds: number;
  minVisibleMs: number;
  visibleMs: number;
  returnUrl: string;
};

export default async function RecompensaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isPt = lang === "pt";
  const t = isPt ? rewardsPt : rewardsEn;

  const store = await cookies();
  const parsed = parseRewardCookie(store.get(REWARD_COOKIE)?.value);
  if (!parsed) return <RewardError t={t} />;

  const statusView = (await rewardBridge
    .status(parsed.sid, parsed.sessionToken)
    .catch(() => null)) as StatusView | null;

  if (!statusView || statusView.status !== "claimed") {
    return <RewardError t={t} />;
  }

  // Palavra aleatória a cada acesso, nunca uma entrada sensível.
  const { words } = getWords();
  const pool = words.filter((w) => !w.isSensitive);
  const word = pool.length ? pool[Math.floor(Math.random() * pool.length)] : words[0];

  return (
    <>
      <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-start gap-4 p-4 py-6 md:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          <BannerHorizontalAds />
          <MissionContent word={word} t={t} isPt={isPt} />
          <RewardIsland
            t={t}
            sid={parsed.sid}
            startedAt={statusView.startedAt}
            minSeconds={statusView.minSeconds ?? 60}
            minVisibleMs={statusView.minVisibleMs ?? 50_000}
            visibleMs={statusView.visibleMs ?? 0}
            returnUrl={statusView.returnUrl}
          />
        </div>

        <aside className="grid gap-4 md:sticky md:top-24" aria-label="Sidebar">
          <BannerSidebarStickyAds />
        </aside>
      </div>

      <div className="mx-auto mb-4 w-full max-w-[1080px] px-4">
        <BannerMultiplexAds />
      </div>
    </>
  );
}
