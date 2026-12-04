import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";

/**
 * The login page is a client component, so it cannot export metadata itself —
 * this layout provides it.
 *
 * Without it the page inherited the root layout's `index: true` and was
 * crawlable, which is both useless (a crawler sees only a form) and a
 * duplicate-content risk across the /pt and /en variants.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isPt = lang !== "en";

  return getStandardMetadata({
    lang,
    title: isPt ? "Iniciar sessão" : "Sign in",
    description: isPt
      ? "Área reservada à gestão do Dicionário Angolano."
      : "Restricted area for Dicionário Angolano management.",
    url: `https://dicionarioangolano.com/${lang}/login`,
    noindex: true,
  });
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
