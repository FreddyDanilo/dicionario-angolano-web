import type { Metadata } from "next";
import { BlogLatestPosts } from "./components/blog-latest-posts";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Suspense } from "react";
import { getBlogLatestPosts } from "@/data-access/get-blog-latest-posts";
import { BlogLatestPostsByCategory } from "./components/blog-latest-posts-by-category";

export const metadata: Metadata = {
  title: "Blog - Dicionário de Português de Angola",
  description: "Explore as últimas atualizações no blog Dicionário angolano",
  openGraph: {
    url: process.env.NEXT_PUBLIC_URL_NAKED,
    type: "website",
    title: "Blog - Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "angolino",
    "angolano",
    "dicionário",
    "angola",
    "mwangolé",
    "dicionário angolano",
    "dicionário de português de angola",
    "blog",
  ],
  alternates: { canonical: process.env.NEXT_PUBLIC_URL_NAKED! },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default async function BlogPage() {
  const { latestPosts, latestPostsIds } = await getBlogLatestPosts();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4">
        <Breadcrumbs items={[{ label: "Blog" }]} />

        <BlogLatestPosts latestPosts={latestPosts} />

        <Suspense>
          <BlogLatestPostsByCategory latestPostsIds={latestPostsIds} />
        </Suspense>
      </div>

      <SchemaOrg
        type="website"
        title="Blog - Dicionário de Português de Angola"
        description="Explore as últimas atualizações no blog Dicionário angolano"
        url="https://dicionarioangolano.com/blog"
      />
    </div>
  );
}
