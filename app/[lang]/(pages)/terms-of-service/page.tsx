import { redirect } from "next/navigation";

type Props = { params: Promise<{ lang: string }> };

/**
 * The service terms were consolidated into the Terms of Use; keep the old URL
 * working with a permanent redirect to the per-language page.
 */
export default async function TermsOfServicePage(props: Props) {
  const { lang } = await props.params;
  redirect(`/${lang}/terms-of-use`);
}
