import { WordForm } from "@/app/components/dashboard/word-form";
import { getWord } from "@/data-access/get-word";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

export default async function EditWordPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedWord = decodeURIComponent(id);
  const { word } = getWord({ word: decodedWord });

  if (!word) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Dicionário", href: "/dashboard/words" },
          { label: "Editar Palavra" },
        ]}
      />
      <h1 className="text-2xl font-bold text-gray-700">Editar Palavra</h1>
      <WordForm initialData={word} />
    </div>
  );
}
