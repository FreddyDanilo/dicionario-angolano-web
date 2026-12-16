import type { Metadata } from "next";
import { BlogLatestPosts } from "./components/blog-latest-posts";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Suspense } from "react";
import { getBlogLatestPosts } from "@/domains/blog/data-access/post.queries";
import { BlogLatestPostsByCategory } from "./components/blog-latest-posts-by-category";

/*
 * Fully static: the blog content is read at build time from Firestore (or the
 * local mock store), so it only changes on deploy. A daily ISR revalidation
 * regenerated ~130 pages and burned ISR writes for content that could not
 * have changed.
 */
export const revalidate = false;
import { getStandardMetadata } from "@/shared/helpers/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Blog" : "Blog",
    description: isPt ? "Explore as últimas atualizações no blog Dicionário angolano" : "Read articles about the Angolan culture, language, and the latest news from the Angolan Dictionary.",
    url: "https://dicionarioangolano.com/blog",
  }),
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
  };
}

export default async function BlogPage() {
  const { latestPosts, latestPostsIds } = await getBlogLatestPosts();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="grid items-start gap-4 p-4">
        <Breadcrumbs items={[{ label: "Blog" }]} />

        {/*
          The blog has no in-page search field: the navbar field switches to
          article search inside `/blog`, so a second input only duplicated it.
        */}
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
