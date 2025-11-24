import type { Metadata } from "next";
import { RandomWord } from "@/app/components/random-word";
import { Categories } from "@/app/components/categories";
import { Dudopost } from "@/app/components/dudopost";
import { WordItem } from "@/app/components/word-item";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { getWords } from "@/data-access/get-words";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { ScrollBlurWrapper } from "@/app/components/scroll-blur-wrapper";

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL}words`,
    type: "website",
    title: "Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  alternates: { canonical: `https://dicionarioangolano.com/words` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function WordsPage() {
  const { words } = getWords();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4 pb-0">
        <Breadcrumbs items={[{ label: "Palavras" }]} />
      </div>

      <Categories />

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <ScrollBlurWrapper className="grid gap-4 md:grid-cols-2" minVelocity={20}>
          {words.map((item, index) => (
            <>
              {index === 0 && (
                <BannerHorizontalAds
                  className="md:col-span-2"
                  key={item.word + index + +"banner"}
                />
              )}

              <WordItem item={item} key={index + item.word} />

              {(index + 1) % 20 === 0 && (
                <BannerHorizontalAds
                  className="md:col-span-2"
                  key={index + item.word + "banner"}
                />
              )}
            </>
          ))}
        </ScrollBlurWrapper>

        <div className="grid gap-4 md:sticky md:top-[96px]">
          <RandomWord />
          <BannerSquareAds />
          <Dudopost />
        </div>
      </div>

      <SchemaOrg
        type="dictionary"
        title="Dicionário de Português de Angola"
        description="Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo."
        url="https://dicionarioangolano.com/words"
      />
    </div>
  );
}
