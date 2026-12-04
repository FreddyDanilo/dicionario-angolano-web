import { Metadata } from "next";
import { OpenSourcePageContent } from "./components/open-source-page-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === "pt";

  return getStandardMetadata({
    lang,
    title: isPt ? "Código aberto" : "Open source",
    description: isPt
      ? "Código do site e do app do Dicionário Angolano no GitHub."
      : "Source code for the Angolan Dictionary website and app on GitHub.",
    url: "https://dicionarioangolano.com/open-source",
  });
}

export default function OpenSourcePage() {
  return <OpenSourcePageContent />;
}
