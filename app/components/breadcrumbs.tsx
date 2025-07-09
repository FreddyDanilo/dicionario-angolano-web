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

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      <Link
        href="/"
        className="flex items-center gap-1 text-gray-600 transition-colors hover:text-gray-900"
      >
        <HomeIcon size={16} />
        Início
      </Link>

      {items.map((item, index) => (
        <Fragment key={index}>
          <ChevronRightIcon size={16} className="text-gray-400" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-gray-900">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
