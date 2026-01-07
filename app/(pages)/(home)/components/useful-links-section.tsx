"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

export function UsefulLinksSection() {
  const { t } = useLanguage();

  const links = [
    {
      category: t("home.useful_links.main_nav"),
      items: [
        {
          title: t("home.useful_links.items.all_words.title"),
          href: "/words",
          description: t("home.useful_links.items.all_words.desc"),
        },
        {
          title: t("home.useful_links.items.categories.title"),
          href: "/category/a",
          description: t("home.useful_links.items.categories.desc"),
        },
        {
          title: t("home.useful_links.items.quiz.title"),
          href: "/quiz",
          description: t("home.useful_links.items.quiz.desc"),
        },
        {
          title: t("home.useful_links.items.search.title"),
          href: "/search",
          description: t("home.useful_links.items.search.desc"),
        },
        {
          title: t("home.useful_links.items.edu.title"),
          href: "/educational-resources",
          description: t("home.useful_links.items.edu.desc"),
        },
        {
          title: t("home.useful_links.items.stats.title"),
          href: "/statistics",
          description: t("home.useful_links.items.stats.desc"),
        },
        {
          title: t("home.useful_links.items.history.title"),
          href: "/language-history",
          description: t("home.useful_links.items.history.desc"),
        },
        {
          title: t("home.useful_links.items.api.title"),
          href: "/api",
          description: t("home.useful_links.items.api.desc"),
        },
      ],
    },
    {
      category: t("home.useful_links.info"),
      items: [
        {
          title: t("home.useful_links.items.about.title"),
          href: "/about-us",
          description: t("home.useful_links.items.about.desc"),
        },
        {
          title: t("home.useful_links.items.contact.title"),
          href: "/contact",
          description: t("home.useful_links.items.contact.desc"),
        },
        {
          title: t("home.useful_links.items.faq.title"),
          href: "/faq",
          description: t("home.useful_links.items.faq.desc"),
        },

        {
          title: t("home.useful_links.items.contribute.title"),
          href: "/contribute",
          description: t("home.useful_links.items.contribute.desc"),
        },
        {
          title: t("home.useful_links.items.transparency.title"),
          href: "/transparency",
          description: t("home.useful_links.items.transparency.desc"),
        },
        {
          title: t("home.useful_links.items.privacy.title"),
          href: "/privacy-policy",
          description: t("home.useful_links.items.privacy.desc"),
        },
        {
          title: t("home.useful_links.items.content_policy.title"),
          href: "/content-policy",
          description: t("home.useful_links.items.content_policy.desc"),
        },
        {
          title: t("home.useful_links.items.editorial.title"),
          href: "/editorial-guidelines",
          description: t("home.useful_links.items.editorial.desc"),
        },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-[1080px] px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-700">
            {t("home.useful_links.title")}
          </h2>
          <p className="text-gray-600">{t("home.useful_links.description")}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {links.map((section) => (
            <div key={section.category} className="rounded-xl bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-700">
                {section.category}
              </h3>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50"
                  >
                    <ArrowRightIcon className="mt-0.5 h-4 w-4 text-red-600 transition-transform group-hover:translate-x-1" />
                    <div>
                      <h4 className="font-medium text-gray-700 group-hover:text-red-600">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
