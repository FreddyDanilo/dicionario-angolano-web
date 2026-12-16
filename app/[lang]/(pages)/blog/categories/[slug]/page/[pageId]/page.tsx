import { Link } from "@/shared/ui/link";
import { unstable_noStore } from "next/cache";
import { Fragment } from "react";
import Image from "next/image";
import { Download } from "@/shared/ui/download";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/constants/urls";
import { RandomWord } from "@/domains/dictionary/presentation/random-word";
import { getBlogPostsByCategory } from "@/domains/blog/data-access/post.queries";
import { getBlogCategories } from "@/domains/blog/data-access/category.queries";
import { getRandomWordsPool } from "@/domains/dictionary/data-access/word.queries";
import { PostCategories } from "../../../../components/post-categories";
import { ArrowUpRightIcon } from "lucide-react";
import { PostAuthor } from "../../../../components/post-author";
import { PaginationControls } from "../../../../components/pagination-controls";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";

interface Props {
  params: Promise<{ slug: string; pageId: string; lang: string }>;
}

export async function generateStaticParams() {
  const { categories } = await getBlogCategories();
  
  const params: { slug: string; pageId: string }[] = [];

  for (const cat of categories) {
    const { totalPages } = await getBlogPostsByCategory({ slug: cat.slug, page: 1 });
    for (let p = 2; p <= totalPages; p++) {
      params.push({ slug: cat.slug, pageId: p.toString() });
    }
  }

  return params;
}

/*
 * Fully static: the blog content is read at build time from Firestore (or the
 * local mock store), so it only changes on deploy. A daily ISR revalidation
 * regenerated ~130 pages and burned ISR writes for content that could not
 * have changed.
 */
export const revalidate = false;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug, pageId, lang } = await params;
  const isPt = lang !== "en";
  const page = Number(pageId);

  const { posts, category } = await getBlogPostsByCategory({ slug, page });

  if (!posts || posts.length === 0) {
    return getStandardMetadata({
      lang,
      title: isPt ? "Categoria não encontrada" : "Category not found",
      description: isPt
        ? "Não foram encontrados artigos nesta categoria."
        : "No articles were found in this category.",
      url: `https://dicionarioangolano.com/${lang}/blog/categories/${slug}/page/${page}`,
      noindex: true,
    });
  }

  return getStandardMetadata({
    lang,
    title: isPt
      ? `Artigos em ${category} - página ${page}`
      : `Articles in ${category} - page ${page}`,
    description: isPt
      ? `Página ${page} dos artigos da categoria ${category} no blog do Dicionário Angolano.`
      : `Page ${page} of articles in the ${category} category on the Dicionário Angolano blog.`,
    url: `https://dicionarioangolano.com/${lang}/blog/categories/${slug}/page/${page}`,
    keywords: [slug, category, "blog", "cultura angolana"],
  });
}

export default async function PostPage({ params }: Props) {
  const { slug, pageId } = await params;
  const page = Number(pageId);

  const { posts, totalPages, category } = await getBlogPostsByCategory({
    slug,
    page,
  });

  if (!posts || posts.length === 0) {
    unstable_noStore();
    if (category) {
      return redirect(`${ROUTES.category}/${slug}`);
    }
    return redirect(ROUTES.blog);
  }

  const randomWordPool = getRandomWordsPool(30);

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <Breadcrumbs
          items={[
            { label: "Blog", href: "/blog" },
            {
              label: `Categoria: ${category}`,
              href: `/blog/categories/${slug}`,
            },
            { label: `Página ${page}` },
          ]}
        />

        <div className="grid gap-2">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Postagens da categoria: {category}
          </h1>
          <p className="text-sm text-gray-600">
            Página {page} de {totalPages}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {posts.map((post, index, array) => (
            <Fragment key={post.slug + index}>
              {index === 0 && (
                <BannerHorizontalAds
                  className="md:col-span-2"
                  key={post.slug + index + +"banner"}
                />
              )}

              <div
                key={post.slug}
                className={`flex flex-col items-start gap-4 xl:flex-row ${index + 1 !== array.length ? "border-b border-b-gray-300 pb-4 xl:border-b-0 xl:pb-0" : ""}`}
              >
                <div className="w-full xl:w-sm">
                  <Image
                    src={post.coverUrl}
                    alt={post.title}
                    className="aspect-video w-full rounded-xl object-cover transition-all group-hover:scale-110 group-hover:blur-xs xl:aspect-square"
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                  />
                </div>

                <div className="grid w-full gap-2">
                  <div className="xl:hidden">
                    <PostAuthor
                      author={post.author}
                      createdAt={post.createdAt}
                    />
                  </div>

                  <Link
                    href={`${ROUTES.blog}/${post.slug}`}
                    className="group flex items-start justify-between gap-2 font-bold transition-all hover:text-gray-700"
                  >
                    <span>{post.title}</span>

                    <div className="w-[16px] pt-1">
                      <ArrowUpRightIcon
                        size={16}
                        className="transition-all group-hover:rotate-45"
                      />
                    </div>
                  </Link>

                  <p className="text-sm">{post.resume}</p>

                  <PostCategories categories={post.categories} />
                </div>
              </div>

              {(index + 1) % 4 === 0 && (
                <BannerHorizontalAds
                  className="md:col-span-2"
                  key={index + post.slug + "banner"}
                />
              )}
            </Fragment>
          ))}
        </div>

        <PaginationControls page={page} totalPages={totalPages} baseUrl={`/blog/categories/${slug}`} />

        <Download />
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord pool={randomWordPool} />

        <BannerSquareAds />
      </div>

      <SchemaOrg
        type="collection"
        title={`Postagens na categoria: ${category} - Dicionário angolano`}
        description={`Explore postagens na categoria ${category} no Dicionário angolano. Página ${page} de ${totalPages}.`}
        url={`https://dicionarioangolano.com/blog/categories/${slug}/page/${page}`}
      />
    </div>
  );
}
