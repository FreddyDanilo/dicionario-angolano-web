"use client";

import { Link } from "@/shared/ui/link";
import { ChevronRightIcon, HomeIcon } from "lucide-react";
import { Fragment } from "react";
import { useLanguage } from "@/app/context/language-context";
import { serializeJsonLd } from "@/shared/helpers/json-ld";

interface Props {
  items: { label: string; href?: string }[];
}

function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

function getResponsiveText(text: string): { mobile: string; desktop: string } {
  return {
    mobile: truncateText(text, 20),
    desktop: truncateText(text, 50),
  };
}

export function Breadcrumbs({ items }: Props) {
  const { t } = useLanguage();

  const schemaList = [
    {
      "@type": "ListItem",
      position: 1,
      name: t("menu.home") || "Início",
      item: "https://dicionarioangolano.com/",
    },
    ...items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: item.label,
      ...(item.href && { item: `https://dicionarioangolano.com${item.href}` }),
    })),
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: schemaList,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 overflow-hidden text-sm"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-gray-900"
        >
          <HomeIcon size={16} />
          <span className="hidden sm:inline">{t("menu.home")}</span>
        </Link>

        {items.map((item, index) => {
          const responsiveText = getResponsiveText(item.label);
          return (
            <Fragment key={index}>
              <ChevronRightIcon size={16} className="shrink-0 text-gray-400" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-gray-600 transition-colors hover:text-gray-900"
                  title={item.label}
                >
                  <span className="inline sm:hidden">
                    {responsiveText.mobile}
                  </span>
                  <span className="hidden sm:inline">
                    {responsiveText.desktop}
                  </span>
                </Link>
              ) : (
                <span className="font-medium text-gray-900" title={item.label}>
                  <span className="inline sm:hidden">
                    {responsiveText.mobile}
                  </span>
                  <span className="hidden sm:inline">
                    {responsiveText.desktop}
                  </span>
                </span>
              )}
            </Fragment>
          );
        })}
      </nav>
    </>
  );
}
