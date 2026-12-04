import { WordForm } from "@/domains/admin/presentation/dashboard/word-form";
import { getWord } from "@/domains/dictionary/data-access/word.queries";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";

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
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Editar Palavra</h1>
        <p className="text-sm text-gray-500">
          Altere os detalhes desta palavra.
        </p>
      </div>
      <WordForm initialData={word} />
    </div>
  );
}
