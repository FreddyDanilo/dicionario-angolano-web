import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { WordForm } from "./components/word-form";
import { WordFormInstructions } from "./components/word-form-instructions";

export const metadata: Metadata = {
  title: "Adicionar Palavra - Dashboard | Dicionário angolano",
  description:
    "Adicione novas palavras ao Dicionário angolano. Contribua para a preservação e expansão do português angolano.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}dashboard/add-word`,
    type: "website",
    title: "Adicionar Palavra - Dashboard | Dicionário angolano",
    siteName: "Dicionário angolano",
    description:
      "Adicione novas palavras ao Dicionário angolano. Contribua para a preservação e expansão do português angolano.",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "adicionar palavra",
    "novo vocabulário",
    "dashboard",
    "administração",
    "contribuição",
    "angolino",
    "dicionário angolano",
    "português de angola",
    "vocabulário angolano",
    "expressões angolanas",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_URL!}dashboard/add-word`,
  },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  robots: {
    index: false,
    follow: false,
  },
};

export default function AddWordPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <SchemaOrg
        type="website"
        title="Adicionar Palavra - Dashboard | Dicionário angolano"
        description="Adicione novas palavras ao Dicionário angolano. Contribua para a preservação e expansão do português angolano."
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard/add-word`}
      />

      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Palavras", href: "/dashboard/words" },
          { label: "Adicionar" },
        ]}
      />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">Adicionar Palavra</h1>
        <p className="text-md text-gray-600">
          Visualize e gerencie todas as palavras do dicionário Contribua para o
          crescimento do Dicionário angolano adicionando novas palavras,
          expressões e significados do português angolano.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <WordForm />
        <div className="space-y-4">
          <WordFormInstructions />
        </div>
      </div>
    </div>
  );
}
