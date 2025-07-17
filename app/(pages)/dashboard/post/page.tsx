import { Metadata } from "next";
import { PostForm } from "./components/post-form";
import {
  getDashboardPost,
  PostDashboard,
} from "@/data-access/get-dashboard-post";
import { getDasboardCategories } from "@/data-access/get-dashboard-categories";
import { FormIncorporateImage } from "./components/form-incorporate-image";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";

export const metadata: Metadata = {
  title: "Criar Postagem - Dashboard | Dicionário angolano",
  description:
    "Crie e publique novos posts no Dicionário angolano. Compartilhe conhecimento sobre palavras, expressões e cultura angolana com a nossa comunidade.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}dashboard/post`,
    type: "website",
    title: "Criar Postagem - Dashboard | Dicionário angolano",
    siteName: "Dicionário angolano",
    description:
      "Crie e publique novos posts no Dicionário angolano. Compartilhe conhecimento sobre palavras, expressões e cultura angolana com a nossa comunidade.",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "criar post",
    "publicar artigo",
    "dashboard",
    "administração",
    "comunidade",
    "angolino",
    "dicionário angolano",
    "português de angola",
    "cultura angolana",
    "expressões angolanas",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}dashboard/post` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  robots: {
    index: false,
    follow: false,
  },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PostPage({ searchParams }: Props) {
  const { categories } = await getDasboardCategories();
  const searchedParams = await searchParams;
  let post: PostDashboard | null = null;

  if (searchedParams) {
    const result = await getDashboardPost({
      slug: String(searchedParams.slug),
    });
    post = result.post;
  }

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Criar Postagem", href: "/dashboard/post" },
        ]}
      />

      <div className="grid gap-2">
        <h1 className="text-xl font-medium text-gray-700">Criar postagem</h1>
        <p className="text-sm text-gray-600">
          Compartilhe conhecimento sobre palavras, expressões e cultura angolana
          com a nossa comunidade.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="w-full">
          <PostForm categories={categories} post={post} />
        </div>

        <div className="w-full">
          <FormIncorporateImage />
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Criar Postagem - Dashboard | Dicionário angolano"
        description="Crie e publique novos posts no Dicionário angolano. Compartilhe conhecimento sobre palavras, expressões e cultura angolana com a nossa comunidade."
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard/post`}
      />
    </div>
  );
}
