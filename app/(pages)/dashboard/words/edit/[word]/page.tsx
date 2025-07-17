import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { getWords } from "@/data-access/get-words";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditWordForm } from "./components/edit-word-form";

interface EditWordPageProps {
  params: {
    word: Promise<Record<string, string | string[] | undefined>>;
  };
}

export async function generateMetadata({
  params,
}: EditWordPageProps): Promise<Metadata> {
  const word = await params.word;
  const decodedWord = await decodeURIComponent(String(word));

  return {
    title: `Editar "${decodedWord}" - Dashboard`,
    description: `Edite a palavra "${decodedWord}" no dicionário angolano.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EditWordPage({ params }: EditWordPageProps) {
  const { words } = getWords();
  const data = await params.word;
  const decodedWord = await decodeURIComponent(String(data));

  const word = words.find((w) => w.word === decodedWord);

  if (!word) {
    notFound();
  }

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <SchemaOrg
        type="website"
        title={`Editar "${decodedWord}" - Dashboard`}
        description={`Edite a palavra "${decodedWord}" no dicionário angolano.`}
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard/words/edit/${encodeURIComponent(decodedWord)}`}
      />

      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Palavras", href: "/dashboard/words" },
          { label: `Editar "${decodedWord}"` },
        ]}
      />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">Editar Palavra</h1>
          <p className="text-md text-gray-600">
            Edite as informações da palavra &ldquo;{decodedWord}&rdquo;
          </p>
        </div>

        <EditWordForm word={word} />
      </div>
    </div>
  );
}
