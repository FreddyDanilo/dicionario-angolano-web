import { WordForm } from "@/app/components/dashboard/word-form";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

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
      <h1 className="text-2xl font-bold text-gray-700">Nova Palavra</h1>
      <WordForm />
    </div>
  );
}
