"use client";

import { ROUTES } from "@/shared/constants/urls";
import Image from "next/image";
import { Link } from "@/shared/ui/link";
import { useLanguage } from "@/app/context/language-context";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-[1080px] px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <Link
              href={ROUTES.home}
              className="flex items-center gap-3 no-underline"
            >
              <Image
                src="/logo.webp"
                width={32}
                height={32}
                alt={t("footer.brand.title")}
                sizes="100vw"
                className="rounded"
                title="Angolino"
              />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {t("footer.brand.title")}
                </h3>
                <p className="text-xs text-gray-600">
                  {t("footer.brand.subtitle")}
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm text-gray-600">
              {t("footer.brand.description")}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">
              {t("footer.sections.navigation")}
            </h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.words}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.words")}
              </Link>
              <Link
                href={ROUTES.blog}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.blog")}
              </Link>
              <Link
                href={ROUTES.search}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.advanced_search")}
              </Link>
              <Link
                href={ROUTES.statistics}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.statistics")}
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">
              {t("footer.sections.support")}
            </h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.contribute}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.contribute")}
              </Link>
              <Link
                href={ROUTES.faq}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.faq")}
              </Link>
              <Link
                href={ROUTES.contact}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.contact")}
              </Link>
              <Link
                href={ROUTES.about_us}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.about")}
              </Link>
              <Link
                href={ROUTES.educational_resources}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.educational_resources")}
              </Link>
              <Link
                href={ROUTES.open_source}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                {t("menu.open_source")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-[1080px] px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link
              href={ROUTES.privacy_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.privacy_policy")}
            </Link>
            <Link
              href={ROUTES.cookie_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.cookie_policy")}
            </Link>
            <Link
              href={ROUTES.terms_of_use}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.terms_of_use")}
            </Link>
            <Link
              href={ROUTES.terms_of_service}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.terms_of_service")}
            </Link>
            <Link
              href={ROUTES.content_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.content_policy")}
            </Link>
            <Link
              href={ROUTES.editorial_guidelines}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.editorial_guidelines")}
            </Link>
            <Link
              href={ROUTES.transparency}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.transparency")}
            </Link>
            <Link
              href={ROUTES.disclaimer}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.disclaimer")}
            </Link>
            <Link
              href={ROUTES.potential_policy_violations}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {t("menu.policy_violations")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="mx-auto max-w-[1080px] px-4 py-6">
          <div className="space-y-2 text-center">
            <p className="text-sm text-gray-600">
              &copy; 2024 - {currentYear}{" "}
              <Link
                href={ROUTES.about_us}
                className="font-medium text-gray-900 hover:underline"
              >
                {t("footer.brand.title")}
              </Link>
              . {t("footer.copyright.text")}
            </p>
            <p className="text-xs text-gray-500">
              {t("footer.copyright.slogan")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
