import type { RewardCopy } from "@/shared/constants/i18n/rewards";

const DUDOPOST_URL = process.env.DUDOPOST_APP_URL || "https://dudopost.app";

export default function RewardError({ t }: { t: RewardCopy }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-[1080px] flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="rounded-3xl bg-gray-50 p-8">
        <h1 className="text-2xl font-bold text-gray-900">{t.expiredTitle}</h1>
        <p className="mt-2 text-sm text-gray-600">{t.expiredBody}</p>
        <a
          href={DUDOPOST_URL}
          className="mt-4 inline-block rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.back}
        </a>
      </div>
    </main>
  );
}
