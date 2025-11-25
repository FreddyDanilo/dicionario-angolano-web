import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getBlogRelatedPosts } from "@/data-access/get-blog-related-posts";
import { NewspaperIcon } from "lucide-react";

interface Props {
  slug: string;
  categories: number[];
}

export async function BlogRelatedPosts({ slug, categories }: Props) {
  const { relatedPosts } = await getBlogRelatedPosts({ slug, categories });

  if (relatedPosts.length <= 0) return null;

  return (
    <div className="grid gap-4">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        <NewspaperIcon size={18} />
        Relacionados
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {relatedPosts.map((post) => (
          <Link
            href={`${ROUTES.blog}/${post.slug}`}
            key={post.slug}
            className="group relative aspect-video overflow-hidden rounded-2xl"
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
    </div>
  );
}
