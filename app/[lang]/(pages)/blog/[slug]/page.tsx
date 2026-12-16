import Image from "next/image";
import { Download } from "@/shared/ui/download";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { getBlogPost } from "@/domains/blog/data-access/post.queries";
import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/constants/urls";
import { RandomWord } from "@/domains/dictionary/presentation/random-word";
import { getRandomWordsPool } from "@/domains/dictionary/data-access/word.queries";
import { MistakeFound } from "@/shared/ui/mistake-found";
import { SharePage } from "@/shared/ui/share-page";
import { unstable_noStore } from "next/cache";
/*
 * Fully static: the blog content is read at build time from Firestore (or the
 * local mock store), so it only changes on deploy. A daily ISR revalidation
 * regenerated ~130 pages and burned ISR writes for content that could not
 * have changed.
 */
export const revalidate = false;
import { PostCategories } from "@/app/[lang]/(pages)/blog/components/post-categories";
import { PostAuthor } from "../components/post-author";
import { Suspense } from "react";
import { sanitizeContent } from "@/shared/helpers/sanitize-content";
import { BlogRelatedPosts } from "@/domains/blog/presentation/blog-related-posts";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";

import { getPublicPosts } from "@/domains/blog/data-access/post.repository";

interface Props {
  params: Promise<{ slug: string; lang: string }>;
}

export async function generateStaticParams() {
  const posts = await getPublicPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const { post } = await getBlogPost({ slug });

  if (!post) {
    // A missing article must not be indexed, but it still needs consistent
    // hreflang/canonical - the previous version emitted a bare canonical and
    // silently dropped the language alternates.
    return getStandardMetadata({
      lang,
      title: "Artigo não encontrado - Dicionário Angolano",
      description:
        "O artigo que procuras não foi encontrado no Dicionário Angolano.",
      url: `https://dicionarioangolano.com/${lang}/blog/${slug}`,
      noindex: true,
    });
  }

  return {
    ...getStandardMetadata({
      lang,
      title: post.title,
      description: post.resume,
      url: `https://dicionarioangolano.com/${lang}/blog/${slug}`,
      image: `https://dicionarioangolano.com${post.smallCoverUrl}`,
      type: "article",
      publishedTime: new Date(post.createdAt).toISOString(),
      modifiedTime: post.updatedAt
        ? new Date(post.updatedAt).toISOString()
        : new Date(post.createdAt).toISOString(),
      authors: [post.author],
      tags: post.categories.map((cat) => cat.name),
      section: "Cultura e Linguística",
      keywords: post.keywords,
    }),
  };
}

export default async function PostPage({ params }: Props) {
  const { slug, lang } = await params;
  const { post } = await getBlogPost({ slug });

  if (!post) {
    unstable_noStore();
    return redirect(ROUTES.home);
  }

  const randomWordPool = getRandomWordsPool(30);

  return (
    <main className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <article className="flex flex-col gap-4 md:min-h-[70vh]">
        <Breadcrumbs
          items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        />

        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">{post.title}</h1>

        <PostCategories categories={post.categories} />

        <PostAuthor
          author={post.author}
          avatarUrl={post.authorAvatar}
          createdAt={post.createdAt}
          updatedAt={post.updatedContentAt}
        />

        {/*
          Explicit intrinsic dimensions (16:9) instead of width/height = 0:
          they prevent layout shift and give Google Images the real geometry.
          This is the article's LCP element, so it loads eagerly.
        */}
        <Image
          src={post.coverUrl}
          alt={post.title}
          title={post.title}
          className="aspect-video w-full rounded-2xl object-cover"
          width={1200}
          height={675}
          sizes="(max-width: 1080px) 100vw, 1080px"
          priority
        />

        <SharePage title={post.title} />

        <BannerHorizontalAds />

        <div
          className="grid gap-4"
          dangerouslySetInnerHTML={{
            __html: sanitizeContent(post.content),
          }}
        />

        <MistakeFound />

        <Download />

        <BannerHorizontalAds />

        <Suspense>
          <BlogRelatedPosts
            categories={post.categories.map(({ id }) => id)}
            slug={post.slug}
          />
        </Suspense>

        <BannerHorizontalAds />
      </article>

      <aside className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord pool={randomWordPool} />
        <BannerSquareAds />
      </aside>

      <SchemaOrg
        type="article"
        title={`${post.title} - Dicionário angolano`}
        description={post.resume}
        url={`https://dicionarioangolano.com/${lang}/blog/${post.slug}`}
        image={`https://dicionarioangolano.com${post.smallCoverUrl}`}
        author={post.author}
        datePublished={new Date(post.createdAt).toISOString()}
        dateModified={post.updatedAt ? new Date(post.updatedAt).toISOString() : new Date(post.createdAt).toISOString()}
      />
    </main>
  );
}
