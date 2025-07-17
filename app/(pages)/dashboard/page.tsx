import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BarChart3Icon,
  BookOpenIcon,
  FileTextIcon,
  PlusIcon,
  SettingsIcon,
  TagIcon,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard - Dicionário angolano",
  description:
    "Painel administrativo do Dicionário angolano. Gerencie posts, categorias, estatísticas e configurações da plataforma.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}dashboard`,
    type: "website",
    title: "Dashboard - Dicionário angolano",
    siteName: "Dicionário angolano",
    description:
      "Painel administrativo do Dicionário angolano. Gerencie posts, categorias, estatísticas e configurações da plataforma.",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "dashboard",
    "painel administrativo",
    "gerenciamento",
    "administração",
    "dicionário angolano",
    "português de angola",
    "posts",
    "categorias",
    "estatísticas",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}dashboard` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  robots: {
    index: false,
    follow: false,
  },
};

const dashboardCards = [
  {
    title: "Criar Postagem",
    description: "Adicione novo conteúdo ao blog do dicionário",
    href: "/dashboard/post",
    icon: PlusIcon,
    color: "bg-blue-500",
  },
  {
    title: "Gerenciar Posts",
    description: "Visualize e edite posts existentes",
    href: "/dashboard/posts",
    icon: FileTextIcon,
    color: "bg-green-500",
  },
  {
    title: "Categorias",
    description: "Organize o conteúdo em categorias",
    href: "/dashboard/categories",
    icon: TagIcon,
    color: "bg-purple-500",
  },
  {
    title: "Estatísticas",
    description: "Veja métricas e dados da plataforma",
    href: "/statistics",
    icon: BarChart3Icon,
    color: "bg-orange-500",
  },
  {
    title: "Palavras",
    description: "Gerencie o dicionário de palavras",
    href: "/dashboard/words",
    icon: BookOpenIcon,
    color: "bg-indigo-500",
  },
  {
    title: "Adicionar Palavra",
    description: "Adicione novas palavras ao dicionário",
    href: "/dashboard/add-word",
    icon: PlusIcon,
    color: "bg-emerald-500",
  },
  {
    title: "Configurações",
    description: "Ajustes e preferências do sistema",
    href: "/dashboard/settings",
    icon: SettingsIcon,
    color: "bg-gray-500",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <SchemaOrg
        type="website"
        title="Dashboard - Dicionário angolano"
        description="Painel administrativo do Dicionário angolano. Gerencie posts, categorias, estatísticas e configurações da plataforma."
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard`}
      />

      <Breadcrumbs items={[{ label: "Dashboard" }]} />

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Bem-vindo ao painel administrativo do Dicionário angolano. Aqui você
          pode gerenciar todo o conteúdo e acompanhar as estatísticas da
          plataforma.
        </p>
      </div>
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-gray-300 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${card.color}`}
                >
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 group-hover:text-gray-700">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {card.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
