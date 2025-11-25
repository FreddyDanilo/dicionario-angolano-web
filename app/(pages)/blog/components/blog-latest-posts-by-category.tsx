import { RandomWord } from "@/app/components/random-word";
import { Dudopost } from "@/app/components/dudopost";
import { getBlogLatestPostsByCategory } from "@/data-access/get-blog-latest-posts-by-category";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import Image from "next/image";
import { Color, COLORS } from "@/constants/colors";
import { BannerSquareAds } from "@/app/components/ads/banner-square-ads";

interface Props {
  latestPostsIds: number[];
}

export async function BlogLatestPostsByCategory({ latestPostsIds }: Props) {
  const { categoriesWithPosts } = await getBlogLatestPostsByCategory({
    excludedPostsIds: latestPostsIds,
  });

  return (
    <div className="grid items-start gap-4 md:grid-cols-[1fr_360px]">
      <div className="grid gap-4">
        <BannerSquareAds />

        {categoriesWithPosts.map(({ category, posts }) => (
          <div key={category.id} className="grid gap-4">
            <Link
              href={`${ROUTES.blog_categories}/${category.slug}`}
              aria-label={`Categoria ${category.name}`}
              title={`Ver postagens da categoria ${category.name}`}
              key={category.slug}
              className={`flex items-center gap-2 rounded-xl border p-2 transition-all hover:px-3 ${COLORS[category.slug as Color].border} ${COLORS[category.slug as Color].bg}`}
            >
              <span
                className={`transition ${COLORS[category.slug as Color].text} flex items-center gap-1 text-sm`}
              >
                {COLORS[category.slug as Color].icon} {category.name}
              </span>
            </Link>

            <div className="grid gap-4 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  href={`${ROUTES.blog}/${post.slug}`}
                  key={post.slug}
                  className="group relative aspect-video overflow-hidden rounded-xl"
                >
                  <Image
                    src={post.coverUrl}
                    alt={post.title}
                    className="aspect-video w-full object-cover transition-all group-hover:scale-110 group-hover:blur-xs"
                    width={0}
                    sizes="100vw"
                    height={0}
                  />

                  <div className="group-hover: absolute bottom-0 left-0 flex h-[75%] w-full items-end bg-gradient-to-t from-black to-transparent p-4 font-bold text-white transition-all group-hover:p-6">
                    <p>{post.title}</p>
                  </div>
                </Link>
              ))}
            </div>

            <BannerSquareAds />
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />
        <BannerSquareAds />

        <Dudopost />
      </div>
    </div>
  );
}
