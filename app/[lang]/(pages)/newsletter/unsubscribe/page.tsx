import { Suspense } from "react";
import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { UnsubscribeForm } from "./unsubscribe-form";

/**
 * Utility page: locale-prefixed canonical + hreflang and `noindex`.
 * Previously it had only a Portuguese title and was indexable.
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
    title: isPt ? "Cancelar subscrição da newsletter" : "Cancel newsletter subscription",
    description: isPt
      ? "Cancele a subscrição da newsletter do Dicionário Angolano."
      : "Unsubscribe from the Dicionário Angolano newsletter.",
    url: `https://dicionarioangolano.com/${lang}/newsletter/unsubscribe`,
    noindex: true,
  });
}

export default function UnsubscribePage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="p-8 text-center text-gray-500">A carregar...</div>}>
        <UnsubscribeForm />
      </Suspense>
    </div>
  );
}
