"use client";

import { useLanguage } from "@/app/context/language-context";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Download } from "./download";
import { PhoneMockImages } from "./phone-mock-images";
import { Title } from "./title";
import { TotalVisitors } from "./total-visitors";

interface HeroSectionProps {
  totalVisitors: number;
}

export function HeroSection({ totalVisitors }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-x-hidden bg-white px-4 pt-24 pb-16 md:pt-32">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <div className="relative mx-auto grid w-full max-w-[1080px] gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <TotalVisitors count={totalVisitors} />

          <Title />

          <p className="mb-6 text-lg text-gray-600">
            {t("home.hero.description")}
          </p>

          <div className="grid gap-6">
            <Link
              href="/words"
              className="mx-auto flex w-fit items-center gap-2 rounded-full bg-red-600 px-6 py-2 font-semibold text-white transition-all hover:bg-red-700 md:mx-0"
            >
              {t("home.hero.explore")}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="grid gap-4">
              <span className="text-sm text-gray-500">
                {t("home.hero.download_app")}
              </span>
              <Download />
            </div>
          </div>
        </div>

        <div className="relative hidden h-full lg:block">
          <PhoneMockImages />
        </div>
      </div>
    </section>
  );
}
