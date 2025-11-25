import Image from "next/image";
import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { NewsMetaTags } from "@/app/components/news-meta-tags";
import { Metadata } from "next";
import { Dudopost } from "@/app/components/dudopost";
import { getBlogPost } from "@/data-access/get-blog-post";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/urls";
import { RandomWord } from "@/app/components/random-word";
import { MistakeFound } from "@/app/components/mistake-found";
import { SharePage } from "@/app/components/share-page";
import { PostCategories } from "@/app/(pages)/blog/components/post-categories";
import { PostAuthor } from "../components/post-author";
import { Suspense } from "react";
import { BlogRelatedPosts } from "@/app/components/blog-related-posts";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";
import { ScrollBlurWrapper } from "@/app/components/scroll-blur-wrapper";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getBlogPost({ slug });

  if (!post) {
    return {
      title: "Postagem não encontrada - Dicionário angolano",
      description:
        "A postagem que você está a procurar não foi encontrada no nosso site.",
      alternates: { canonical: `https://dicionarioangolano.com/blog/${slug}` },
    };
  }

  return {
    title: post.title,
    description: post.resume,
    openGraph: {
      url: `https://dicionarioangolano.com/blog/${slug}`,
      type: "article",
      title: post.title,
      siteName: "Dicionário angolano",
      images: [`https://dicionarioangolano.com${post.smallCoverUrl}`],
      publishedTime: post.createdAt.toISOString(),
      modifiedTime:
        post.updatedAt?.toISOString() || post.createdAt.toISOString(),
      authors: [post.author],
      section: "Cultura e Linguística",
      tags: post.categories.map((cat) => cat.name),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.resume,
      images: `https://dicionarioangolano.com${post.smallCoverUrl}`,
    },
    keywords: post.keywords,
    alternates: {
      canonical: `https://dicionarioangolano.com/blog/${post.slug}`,
    },
    authors: [{ name: post.author, url: "https://freddydanilo.com" }],
    category: "Education",
    other: {
      "article:published_time": post.createdAt.toISOString(),
      "article:modified_time":
        post.updatedAt?.toISOString() || post.createdAt.toISOString(),
      "article:author": post.author,
      "article:section": "Cultura e Linguística",
      "article:tag": post.categories.map((cat) => cat.name).join(", "),
      news_keywords:
        post.categories.map((cat) => cat.name).join(", ") +
        ", português de angola, cultura angolana",
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { post } = await getBlogPost({ slug });

  if (!post) return redirect(ROUTES.home);

  return (
    <div className="items-start gap-4 grid grid-cols-1 md:grid-cols-[1fr_360px] mx-auto p-4 max-w-[1080px]">
      <NewsMetaTags
        title={post.title}
        description={post.resume}
        publishedTime={post.createdAt.toISOString()}
        modifiedTime={post.updatedAt?.toISOString()}
        author={post.author}
        section="Cultura e Linguística"
        tags={post.categories.map((cat) => cat.name)}
        image={`https://dicionarioangolano.com${post.smallCoverUrl}`}
      />

      <ScrollBlurWrapper className="flex flex-col gap-4 md:min-h-[70vh]">
        <Breadcrumbs
          items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        />

        <h1 className="font-bold text-gray-700 text-xl">{post.title}</h1>

        <PostCategories categories={post.categories} />

        <PostAuthor author={post.author} createdAt={post.createdAt} />

        <Image
          src={post.coverUrl}
          alt={post.title}
          className="rounded-2xl w-full object-cover aspect-video"
          width={0}
          sizes="100vw"
          height={0}
        />

        <SharePage title={post.title} />

        <BannerHorizontalAds />

        <div
          className="gap-4 grid"
          dangerouslySetInnerHTML={{ __html: post.content }}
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

        <Suspense>
          <QuizHighlights />
        </Suspense>
      </ScrollBlurWrapper>

      <div className="md:top-[96px] md:sticky gap-4 grid">
        <RandomWord />
        <BannerSquareAds />
        <Dudopost />
      </div>

      <SchemaOrg
        type="article"
        title={`${post.title} - Dicionário angolano`}
        description={post.resume}
        url={`https://dicionarioangolano.com/blog/${post.slug}`}
        image={`https://dicionarioangolano.com${post.smallCoverUrl}`}
        author={post.author}
        datePublished={post.createdAt.toISOString()}
      />
    </div>
  );
}
