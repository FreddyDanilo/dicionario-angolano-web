import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { getDashboardPosts } from "@/domains/admin/data-access/dashboard.queries";
import { getTotalWords } from "@/domains/dictionary/data-access/word.queries";
import { BookOpen, FileText } from "lucide-react";
import { StatsCard } from "@/domains/admin/presentation/dashboard/home/stats-card";
import { RecentActivity } from "@/domains/admin/presentation/dashboard/home/recent-activity";

export default async function DashboardPage() {
  const { posts } = await getDashboardPosts();
  const { totalWords } = getTotalWords();

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Visão Geral</h1>
        <p className="text-sm text-gray-500">
          Resumo da atividade e estatísticas do sistema.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          label="Palavras no Dicionário"
          value={totalWords}
          icon={BookOpen}
          colorClass="bg-gray-50 text-gray-700"
        />
        <StatsCard
          label="Artigos Publicados"
          value={posts.length}
          icon={FileText}
          colorClass="bg-gray-50 text-gray-700"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
        <div className="border-b border-gray-100 bg-gray-50/30 p-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Atividade Recente
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Os últimos artigos publicados no blog.
          </p>
        </div>
        <RecentActivity posts={posts} />
      </div>
    </div>
  );
}
