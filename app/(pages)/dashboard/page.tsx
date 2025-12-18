import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { getDashboardPosts } from "@/data-access/get-dashboard-posts";
import { getTotalWords } from "@/data-access/get-total-words";
import { BookOpen, FileText } from "lucide-react";
import { StatsCard } from "@/app/components/dashboard/home/stats-card";
import { RecentActivity } from "@/app/components/dashboard/home/recent-activity";

export default async function DashboardPage() {
  const { posts } = await getDashboardPosts();
  const { totalWords } = getTotalWords();

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <h1 className="text-2xl font-bold text-gray-700">Visão Geral</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          label="Palavras no Dicionário"
          value={totalWords}
          icon={BookOpen}
          colorClass="bg-blue-100 text-blue-600"
        />
        <StatsCard
          label="Artigos Publicados"
          value={posts.length}
          icon={FileText}
          colorClass="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Atividade Recente
        </h2>
        <RecentActivity posts={posts} />
      </div>
    </div>
  );
}
