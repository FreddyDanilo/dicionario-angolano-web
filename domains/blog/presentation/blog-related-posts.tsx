import Image from "next/image";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { getBlogRelatedPosts } from "@/domains/blog/data-access/post.queries";
import { NewspaperIcon } from "lucide-react";
import { getThumbnailUrl } from "@/shared/helpers/image";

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
              src={getThumbnailUrl(post.coverUrl)}
              alt={post.title}
              className="aspect-video w-full object-cover transition-all group-hover:scale-110 group-hover:blur-xs"
              width={1200}
              loading="lazy"
              decoding="async"
              sizes="100vw"
              height={675}
            />

            <div className="group-hover: absolute bottom-0 left-0 flex h-[75%] w-full items-end bg-linear-to-t from-black to-transparent p-4 font-bold text-white transition-all group-hover:p-6">
              <p>{post.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
