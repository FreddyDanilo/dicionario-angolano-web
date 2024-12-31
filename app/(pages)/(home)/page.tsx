import type { Metadata } from "next";
import { RandomWord } from "@/components/random-word";
// import { Words } from "@/components/words";
import { Categories } from "@/components/categories";
import { Dudopost } from "@/components/dudopost";

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola - Angolino",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: "https://angolino.freddydanilo.com",
    type: "website",
    title: "Dicionário de Português de Angola - Angolino",
    siteName: "Angolino",
    images: ["https://angolino.freddydanilo.com/banner.png"],
  },
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  metadataBase: new URL("https://angolino.freddydanilo.com/"),
  alternates: { canonical: "/" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function HomePage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <Categories />

      <div className="grid gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div>algumas palavras</div>

        <div className="grid gap-4">
          <RandomWord />
          <Dudopost />
        </div>
        {/* <Words /> */}
      </div>
    </div>
  );
}
