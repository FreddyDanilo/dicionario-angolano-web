import Link from "next/link";
import type { Metadata } from "next";
import { BlogLatestPosts } from "./components/blog-latest-posts";
import { Suspense } from "react";
import { getBlogLatestPosts } from "@/data-access/get-blog-latest-posts";
import { BlogLatestPostsByCategory } from "./components/blog-latest-posts-by-category";
import { ROUTES } from "@/constants/urls";
import { NewspaperIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog - Dicionário de Português de Angola - Angolino",
  description: "Explore as últimas atualizações no blog Angolino",
  openGraph: {
    url: process.env.NEXT_PUBLIC_URL_NAKED,
    type: "website",
    title: "Blog - Dicionário de Português de Angola - Angolino",
    siteName: "Angolino",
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
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default async function BlogPage() {
  const { latestPosts, latestPostsIds } = await getBlogLatestPosts();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4">
        <Link href={ROUTES.blog} className="cursor-pointer">
          <h2
            className={`flex items-center gap-2 text-lg font-bold text-gray-700 transition-all hover:gap-3`}
          >
            <NewspaperIcon size={18} />
            Conteúdo que possa te interessar
          </h2>
        </Link>

        <BlogLatestPosts latestPosts={latestPosts} />

        <Suspense>
          <BlogLatestPostsByCategory latestPostsIds={latestPostsIds} />
        </Suspense>
      </div>
    </div>
  );
}
