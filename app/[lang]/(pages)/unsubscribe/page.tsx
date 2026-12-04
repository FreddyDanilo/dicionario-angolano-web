import { Metadata } from "next";
import { Suspense } from "react";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { UnsubscribeForm } from "./unsubscribe-form";

/**
 * Utility page: bilingual metadata, a locale-prefixed canonical + hreflang, and
 * `noindex` — it previously had none of those and was indexable.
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
    title: isPt ? "Cancelar subscrição" : "Cancel subscription",
    description: isPt
      ? "Cancele a sua subscrição da newsletter do Dicionário Angolano."
      : "Cancel your Dicionário Angolano newsletter subscription.",
    url: `https://dicionarioangolano.com/${lang}/unsubscribe`,
    noindex: true,
  });
}

export default function UnsubscribePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/5 sm:p-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Cancelar Subscrição
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            É uma pena ver-te partir! Insere o teu e-mail abaixo para cancelares a tua subscrição da nossa newsletter permanentemente.
          </p>
        </div>

        {/* `UnsubscribeForm` reads `useSearchParams`, which Next requires to be
            wrapped in a Suspense boundary or the build fails. */}
        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-gray-100" />}>
          <UnsubscribeForm />
        </Suspense>
      </div>
    </div>
  );
}
