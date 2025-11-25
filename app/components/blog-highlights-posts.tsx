import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getBlogHighlightsPosts } from "@/data-access/get-blog-highlights-posts";
import { NewspaperIcon } from "lucide-react";

export async function BlogHighlightsPosts() {
  const { posts } = await getBlogHighlightsPosts();

  if (posts.length <= 0) return null;

  return (
    <div className="grid gap-4">
      <Link href={ROUTES.blog} className="cursor-pointer">
        <h2
          className={`flex items-center gap-2 text-lg font-bold text-gray-700 transition-all hover:gap-3`}
        >
          <NewspaperIcon size={18} />
          Conteúdo que possa te interessar
        </h2>
      </Link>

      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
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
