"use client";

import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import Image from "next/image";
import { Color, COLORS } from "@/shared/constants/colors";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";
import { useLanguage } from "@/app/context/language-context";
import { getThumbnailUrl } from "@/shared/helpers/image";

interface Post {
  slug: string;
  coverUrl: string;
  title: string;
  resume: string;
  author: string;
  createdAt: Date;
  categories: Category[];
}

interface Category {
  id: number;
  name: string;
  slug: string;
  postCount?: number;
}

interface CategoryWithPosts {
  category: Category;
  posts: Post[];
}

interface Props {
  categoriesWithPosts: CategoryWithPosts[];
  randomWordSlot: React.ReactNode;
}

export function BlogLatestPostsByCategoryContent({
  categoriesWithPosts,
  randomWordSlot,
}: Props) {
  const { t } = useLanguage();

  return (
    <div className="grid items-start gap-4 md:grid-cols-[1fr_360px]">
      <div className="grid gap-4">
        <BannerSquareAds />

        {categoriesWithPosts.map(({ category, posts }) => {
          const colorConfig =
            COLORS[category.slug as Color] || COLORS.technology;
          return (
            <div key={category.id} className="grid gap-4">
              <Link
                href={`${ROUTES.blog_categories}/${category.slug}`}
                aria-label={`${t("category.breadcrumbs")} ${category.name}`}
                title={`${t("category.words_in_category") || "Ver postagens de"} ${category.name}`}
                key={category.slug}
                className={`inline-flex w-fit items-center justify-center gap-2 rounded-xl px-4 py-2 transition-colors hover:opacity-80 ${colorConfig.bg}`}
              >
                <span
                  className={`transition ${colorConfig.text} flex items-center gap-1 font-semibold text-sm`}
                >
                  {colorConfig.icon} {category.name}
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
                      src={getThumbnailUrl(post.coverUrl)}
                      alt={post.title}
                      className="aspect-video w-full object-cover transition-all group-hover:scale-110 group-hover:blur-xs"
                      width={1200}
                      loading="lazy"
                      decoding="async"
                      sizes="100vw"
                      height={675}
                    />

                    <div className="absolute bottom-0 left-0 flex h-[75%] w-full items-end bg-linear-to-t from-black to-transparent p-4 font-bold text-white transition-all group-hover:p-6">
                      <p>{post.title}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <BannerSquareAds />
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        {randomWordSlot}
        <BannerSquareAds />
      </div>
    </div>
  );
}
