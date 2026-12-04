"use client";

import { getTotalWords } from "@/domains/dictionary/data-access/word.queries";
import data from "@/public/app-version.json";
import { MegaphoneIcon } from "lucide-react";
import { REVIEWS } from "../reviews";
import { ReviewsCarousel } from "./reviews-carousel";
import { useLanguage } from "@/app/context/language-context";
import { formatStoreDate } from "@/shared/helpers/store-date";

const app = data as AppVersion;

type AppVersion = {
  android: {
    version: string;
    news: string[];
  };
  ios: {
    version: string;
    news: string[];
  };
  date: string;
};

export function AboutSection() {
  const { totalWords } = getTotalWords();
  const { t, language } = useLanguage();

  return (
    <section
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white py-16"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <div className="relative mx-auto w-full max-w-[1080px] px-4">
        <div className="grid gap-12">
          <div className="text-center">
            <h2
              id="about-heading"
              className="mb-6 text-2xl font-bold text-gray-900"
            >
              {t("home.about.title")}
            </h2>

            <p className="text-gray-600">{t("home.about.intro")}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-8">
                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  {t("home.about.mission")}
                </p>
                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  {t("home.about.collection_prefix")}{" "}
                  <strong className="text-red-600">
                    {totalWords} {t("home.words")}
                  </strong>{" "}
                  {t("home.about.collection_suffix")}
                </p>

                <ul className="grid gap-3 text-gray-700">
                  {[
                    t("home.about.bullets.0"),
                    t("home.about.bullets.1"),
                    t("home.about.bullets.2"),
                    t("home.about.bullets.3"),
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-8">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">
                  {t("home.about.importance_title")}
                </h3>
                <p className="text-gray-700">
                  {t("home.about.importance_desc")}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-8">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">
                  {t("home.about.contribution_title")}
                </h3>
                <p className="text-gray-700">
                  {t("home.about.contribution_desc")}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  {t("home.about.consult_title")}
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>{t("home.about.consult_tips_1")}</p>
                  <p>{t("home.about.consult_tips_2")}</p>
                  <div>
                    <p className="text-sm text-gray-600">
                      {t("home.about.consult_example_prefix")}{" "}
                      <span className="font-bold text-red-700">
                        &quot;kwanza&quot;
                      </span>
                      {t("home.about.consult_example_input")}{" "}
                      <span className="font-bold text-red-700">
                        &quot;cuanza&quot;{" "}
                      </span>
                      {t("home.about.consult_example_or")}{" "}
                      <span className="font-bold text-red-700">
                        &quot;quanza&quot;
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4">
                <h3 className="font-bold text-gray-900">
                  {t("home.about.values_title")}
                </h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: t("home.about.values.culture.title"),
                      desc: t("home.about.values.culture.desc"),
                    },
                    {
                      title: t("home.about.values.education.title"),
                      desc: t("home.about.values.education.desc"),
                    },
                    {
                      title: t("home.about.values.quality.title"),
                      desc: t("home.about.values.quality.desc"),
                    },
                    {
                      title: t("home.about.values.inclusion.title"),
                      desc: t("home.about.values.inclusion.desc"),
                    },
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl bg-white p-3"
                    >
                      <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                      <div>
                        <strong className="block text-gray-900">
                          {item.title}
                        </strong>
                        <span className="text-sm text-gray-600">
                          {item.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-700">
              {t("home.about.reviews_title")}
            </h2>
            <ReviewsCarousel reviews={REVIEWS} />
          </div>

          <div className="mx-auto flex w-fit items-center justify-center gap-2 rounded-full bg-white px-6 py-2 text-center text-sm text-gray-500">
            <MegaphoneIcon size={16} className="text-red-600" />
            <span>
              {t("home.about.last_update")}{" "}
              {/* The store's "updated on" day, formatted for the reader. */}
              {app.date && formatStoreDate(app.date, language)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
