import Link from "next/link";
import Image from "next/image";
import { Download } from "@/app/components/download";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/urls";
import { RandomWord } from "@/app/components/random-word";
import { getBlogPostsByCategory } from "@/data-access/get-blog-posts-by-category";
import { PostCategories } from "../../components/post-categories";
import { ArrowUpRightIcon } from "lucide-react";
import { PostAuthor } from "../../components/post-author";
import { Dudopost } from "@/app/components/dudopost";
import { PaginationControls } from "../../components/pagination-controls";
import { BannerHorizontalAds } from "@/app/components/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const searchedParams = await searchParams;

  let page = 1;

  if (searchedParams.page && !Number.isNaN(Number(searchedParams.page))) {
    page = Number(searchedParams.page);
  }

  const { posts, category } = await getBlogPostsByCategory({ slug, page });

  if (!posts || posts.length === 0) {
    return {
      title: "Categoria não encontrada - Dicionário angolano",
      description: "Não foram encontrados posts nesta categoria.",
      alternates: {
        canonical: `https://dicionarioangolano.com/blog/categories/${slug}`,
      },
    };
  }

  return {
    title: `Postagens na categoria: ${category}`,
    description: `Explore postagens na categoria ${category}.`,
    openGraph: {
      url: `https://dicionarioangolano.com/blog/categories/${slug}`,
      type: "website",
      title: `Postagens na categoria: ${category}`,
      siteName: "Dicionário angolano",
      images: [`https://dicionarioangolano.com/banner.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: `Postagens na categoria: ${category}`,
      description: `Explore postagens na categoria ${category}.`,
      images: `https://dicionarioangolano.com/banner.png`,
    },
    keywords: slug,
    alternates: {
      canonical: `https://dicionarioangolano.com/blog/categories/${slug}`,
    },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default async function PostPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const searchedParams = await searchParams;

  let page = 1;

  if (searchedParams.page && !Number.isNaN(Number(searchedParams.page))) {
    page = Number(searchedParams.page);
  }

  const { posts, totalPages, category } = await getBlogPostsByCategory({
    slug,
    page,
  });

  if (!posts || posts.length === 0) {
    if (category) {
      return redirect(`${ROUTES.category}/${slug}`);
    }
    return redirect(ROUTES.blog);
  }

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
          <h1 className="text-xl font-bold text-gray-700">
            Postagens da categoria: {category}
          </h1>
          <p className="text-sm text-gray-600">
            Página {page} de {totalPages}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {posts.map((post, index, array) => (
            <>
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
                    width={0}
                    height={0}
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
            </>
          ))}
        </div>

        <PaginationControls page={page} totalPages={totalPages} />

        <Download />
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />

        <BannerSquareAds />

        <Dudopost />
      </div>

      <SchemaOrg
        type="collection"
        title={`Postagens na categoria: ${category} - Dicionário angolano`}
        description={`Explore postagens na categoria ${category} no Dicionário angolano. Página ${page} de ${totalPages}.`}
        url={`https://dicionarioangolano.com/blog/categories/${slug}${page > 1 ? `?page=${page}` : ""}`}
      />
    </div>
  );
}
