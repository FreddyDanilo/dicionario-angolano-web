"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { ROUTES } from "@/shared/constants/urls";
import Image from "next/image";
import { Link } from "@/shared/ui/link";
import { BannerHorizontalAds } from "@/shared/ui/ads/banner-horizontal-ads";
import { BannerSquareAds } from "@/shared/ui/ads/banner-square-ads";
import { PostCategory } from "@/domains/blog/data-access/post.queries";
import { useLanguage } from "@/app/context/language-context";
import { getThumbnailUrl } from "@/shared/helpers/image";

interface Props {
 query: string;
 results: PostCategory[];
 randomWordSlot: React.ReactNode;
}

export function BlogSearchContent({ query, results, randomWordSlot }: Props) {
 const { t } = useLanguage();

 const resultsTitle = t("blog.search_results_title").replace("{query}", query);
 const noResultsText = t("blog.no_results");

 return (
 <div className="mx-auto grid w-full max-w-[1080px] p-4">
 <Breadcrumbs
 items={[
 { label: "Blog", href: ROUTES.blog },
 { label: t("blog.search") || "Pesquisa" },
 ]}
 />

 <div className="mt-4 grid items-start gap-8 md:grid-cols-[1fr_360px]">
 <div>
 <h1 className="mb-6 text-2xl font-bold">
 {query ? resultsTitle : t("blog.search")}
 </h1>

 {results.length === 0 ? (
 <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
 <p className="font-medium text-gray-500">{noResultsText}</p>
 </div>
 ) : (
 <div className="grid gap-6 md:grid-cols-2">
 {results.map((post) => (
 <Link
 href={`${ROUTES.blog}/${post.slug}`}
 key={post.slug}
 className="group relative aspect-video overflow-hidden rounded-2xl transition- hover:"
 >
 <Image
 src={getThumbnailUrl(post.coverUrl)}
 alt={post.title}
 className="aspect-video w-full object-cover transition-all group-hover:scale-110 group-hover:blur-xs"
 width={500}
 height={300}
 loading="lazy"
 decoding="async"
 />

 <div className="absolute bottom-0 left-0 flex h-[80%] w-full items-end bg-linear-to-t from-black/80 to-transparent p-4 font-bold text-white transition-all group-hover:p-6">
 <p className="text-lg leading-tight">{post.title}</p>
 </div>
 </Link>
 ))}
 </div>
 )}

 <div className="my-8">
 <BannerHorizontalAds />
 </div>
 </div>

 <aside className="grid gap-4 md:sticky md:top-[96px]">
 {randomWordSlot}
 <BannerSquareAds />
 </aside>
 </div>
 </div>
 );
}
