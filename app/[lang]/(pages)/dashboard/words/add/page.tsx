import { WordForm } from "@/domains/admin/presentation/dashboard/word-form";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";

export default function AddWordPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Dicionário", href: "/dashboard/words" },
          { label: "Nova Palavra" },
        ]}
      />
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Nova Palavra</h1>
        <p className="text-sm text-gray-500">
          Adicione uma nova palavra ao dicionário.
        </p>
      </div>
      <WordForm />
    </div>
  );
}
