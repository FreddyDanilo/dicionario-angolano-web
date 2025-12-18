"use client";

import { PostCategory } from "@/data-access/get-blog-posts-by-category";
import Image from "next/image";
import { PostCategories } from "./post-categories";
import { ROUTES } from "@/constants/urls";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  latestPosts: PostCategory[];
}

export function BlogLatestPosts({
  latestPosts: [last, penultimate, antepenultimate],
}: Props) {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4 md:aspect-video md:grid-cols-[1fr_360px]">
      <div className="group relative aspect-square h-full overflow-hidden rounded-2xl md:aspect-auto">
        <Image
          src={last.coverUrl}
          alt={last.title}
          className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
          width={0}
          sizes="100vw"
          height={0}
        />

        <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-[100%] md:h-[75%]">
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
        <div className="group relative h-full overflow-hidden rounded-2xl">
          <Image
            src={penultimate.coverUrl}
            alt={penultimate.title}
            className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
            width={0}
            sizes="100vw"
            height={0}
          />

          <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-[100%]">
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

        <div className="group relative h-full overflow-hidden rounded-2xl">
          <Image
            src={antepenultimate.coverUrl}
            alt={antepenultimate.title}
            className="h-full w-full rounded-2xl object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-xs"
            width={0}
            sizes="100vw"
            height={0}
          />

          <div className="absolute bottom-0 left-0 flex h-[95%] w-full flex-col justify-end overflow-hidden bg-linear-to-t from-black to-transparent p-4 transition-all duration-300 group-hover:h-[100%]">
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
