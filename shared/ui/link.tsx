"use client";

import NextLink, { LinkProps as NextLinkProps } from "next/link";
import { useParams } from "next/navigation";
import { AnchorHTMLAttributes, forwardRef } from "react";

type LinkProps = NextLinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps>;

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ href, prefetch = false, ...rest }, ref) => {
    const params = useParams();
    const lang = params?.lang as string;

    let localizedHref = href;

    if (
      lang &&
      typeof href === "string" &&
      href.startsWith("/") &&
      !href.startsWith(`/${lang}/`) &&
      href !== `/${lang}` &&
      !href.startsWith("/api/") &&
      !href.startsWith("/_next/")
    ) {
      localizedHref = `/${lang}${href === "/" ? "" : href}`;
    }

    return <NextLink ref={ref} href={localizedHref} prefetch={prefetch} {...rest} />;
  },
);

Link.displayName = "Link";
