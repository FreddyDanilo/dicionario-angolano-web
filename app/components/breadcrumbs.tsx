import Link from "next/link";
import { ChevronRightIcon, HomeIcon } from "lucide-react";
import { Fragment } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      <Link
        href="/"
        className="flex flex-shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-gray-900"
      >
        <HomeIcon size={16} />
        Início
      </Link>

      {items.map((item, index) => (
        <Fragment key={index}>
          <ChevronRightIcon size={16} className="flex-shrink-0 text-gray-400" />
          {item.href ? (
            <Link
              href={item.href}
              className="truncate text-gray-600 transition-colors hover:text-gray-900"
              title={item.label}
            >
              {truncateText(item.label)}
            </Link>
          ) : (
            <span
              className="truncate font-medium text-gray-900"
              title={item.label}
            >
              {truncateText(item.label)}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
