"use client";

import { useLanguage } from "@/app/context/language-context";
import { ArrowRight } from "lucide-react";
import { Link } from "@/shared/ui/link";
import { Download } from "./download";
import { Title } from "./title";
import { TotalVisitors } from "./total-visitors";

interface HeroSectionProps {
  totalVisitors: number;
}

/**
 * Home hero — single centred column.
 *
 * The phone mockups that used to occupy a right-hand column were removed, so
 * the layout is no longer a two-column grid and every text block is centred at
 * all breakpoints (it used to switch to left-aligned from `lg` up).
 *
 * This also removed the page's LCP image: the hero previously loaded up to
 * ~341 KB of mockups, with one of them preloaded as the Largest Contentful
 * Paint. The H1 is now the LCP element, which is both lighter and faster.
 */
export function HeroSection({ totalVisitors }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="overflow relative flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 pt-12 pb-16 md:pt-16">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <div className="relative mx-auto flex w-full max-w-[1080px] flex-col items-center text-center">
        <TotalVisitors count={totalVisitors} />

        <Title />

        <p className="mb-6 max-w-[720px] text-lg text-gray-600">
          {t("home.hero.description")}
        </p>

        <div className="grid justify-items-center gap-6">
          <Link
            href="/words"
            className="flex w-fit items-center gap-2 rounded-full bg-[#821A21] px-6 py-2 font-semibold text-white transition-all hover:bg-[#CF2C37]"
          >
            {t("home.hero.explore")}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>

          <div className="grid justify-items-center gap-4">
            <span className="text-sm text-gray-500">
              {t("home.hero.download_app")}
            </span>
            <Download />
          </div>
        </div>
      </div>
    </section>
  );
}
