"use client";

import { PostCategory } from "@/domains/blog/data-access/post.queries";
import Image from "next/image";
import { PostCategories } from "./post-categories";
import { ROUTES } from "@/shared/constants/urls";
import { Link } from "@/shared/ui/link";
import { ArrowUpRightIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";
import { getThumbnailUrl } from "@/shared/helpers/image";

interface Props {
  latestPosts: PostCategory[];
}

export function BlogLatestPosts({
  latestPosts: [last, penultimate, antepenultimate],
}: Props) {
  const { t } = useLanguage();

  return (
    /*
     * Desktop: the featured posts fill the first screen - viewport height
     * minus the navbar, minus the blog chrome above this block (page padding +
     * breadcrumbs + grid gap) and minus the `gap-4` left below it, so the block
     * stops one rhythm step short of the fold instead of touching it. Tablets
     * keep the 16/9 box and mobile keeps the intrinsic ratios below.
     *
     * `grid-rows-[minmax(0,1fr)]` is load-bearing: the cards size themselves
     * with `h-full`, whose percentage cannot resolve against an auto-sized row,
     * so the row grew to the images' intrinsic height (~906px) and spilled out
     * of the box. Pinning the row to the box height (and allowing it to shrink
     * to 0) is what makes the cards fit instead of overflowing.
     */
    <div className="grid gap-4 md:aspect-video md:grid-cols-[1fr_360px] md:grid-rows-[minmax(0,1fr)] lg:aspect-auto lg:h-[calc(100vh_-_var(--navbar-height)_-_var(--blog-hero-above)_-_var(--blog-hero-below))]">
      <div className="group relative aspect-square h-full overflow-hidden rounded-2xl md:aspect-auto">
        <Image
          src={getThumbnailUrl(last.coverUrl)}
          alt={last.title}
          className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
          width={1200}
          priority={true}
          decoding="async"
          sizes="100vw"
          height={675}
        />

        <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-full md:h-[75%]">
          <div className="grid gap-2">
            <PostCategories categories={last.categories} isAlternative />

            <Link
              href={`${ROUTES.blog}/${last.slug}`}
              className="flex cursor-pointer items-start justify-between text-white hover:text-gray-300"
            >
              <h2 className="font-bold">{last.title}</h2>

              <div className="w-[16px] pt-1">
                <ArrowUpRightIcon
                  size={16}
                  className="transition-all group-hover:rotate-45"
                />
              </div>
            </Link>
          </div>

          <Link
            href={`${ROUTES.blog}/${last.slug}`}
            className="mt-0 max-h-0 cursor-pointer overflow-hidden text-sm text-gray-100 opacity-0 transition-all duration-300 group-hover:mt-2 group-hover:max-h-[100px] group-hover:opacity-100"
          >
            {last.resume}
          </Link>
        </div>
      </div>

      <div className="flex h-full flex-col gap-4">
        <div className="group relative aspect-video overflow-hidden rounded-2xl md:aspect-auto md:h-full">
          <Image
            src={getThumbnailUrl(penultimate.coverUrl)}
            alt={penultimate.title}
            className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
            width={1200}
            loading="lazy"
            decoding="async"
            sizes="100vw"
            height={675}
          />

          <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-full">
            <div className="grid gap-2">
              <PostCategories
                categories={penultimate.categories}
                isAlternative
              />

              <Link
                href={`${ROUTES.blog}/${penultimate.slug}`}
                className="flex cursor-pointer items-start justify-between text-white hover:text-gray-300"
              >
                <h2 className="font-bold">{penultimate.title}</h2>

                <div className="w-[16px] pt-1">
                  <ArrowUpRightIcon
                    size={16}
                    className="transition-all group-hover:rotate-45"
                  />
                </div>
              </Link>
            </div>

            <Link
              href={`${ROUTES.blog}/${penultimate.slug}`}
              className="mt-0 max-h-0 cursor-pointer overflow-hidden text-sm text-gray-100 opacity-0 transition-all duration-300 group-hover:mt-2 group-hover:max-h-[100px] group-hover:opacity-100"
            >
              {penultimate.resume}
            </Link>
          </div>
        </div>

        <div className="group relative aspect-video overflow-hidden rounded-2xl md:aspect-auto md:h-full">
          <Image
            src={getThumbnailUrl(antepenultimate.coverUrl)}
            alt={antepenultimate.title}
            className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
            width={1200}
            loading="lazy"
            decoding="async"
            sizes="100vw"
            height={675}
          />

          <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-full">
            <div className="grid gap-2">
              <PostCategories
                categories={antepenultimate.categories}
                isAlternative
              />

              <Link
                href={`${ROUTES.blog}/${antepenultimate.slug}`}
                className="flex cursor-pointer items-start justify-between text-white hover:text-gray-300"
              >
                <h2 className="font-bold">{antepenultimate.title}</h2>

                <div className="w-[16px] pt-1">
                  <ArrowUpRightIcon
                    size={16}
                    className="transition-all group-hover:rotate-45"
                  />
                </div>
              </Link>
            </div>

            <Link
              href={`${ROUTES.blog}/${antepenultimate.slug}`}
              className="mt-0 max-h-0 cursor-pointer overflow-hidden text-sm text-gray-100 opacity-0 transition-all duration-300 group-hover:mt-2 group-hover:max-h-[100px] group-hover:opacity-100"
            >
              {last.resume}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
