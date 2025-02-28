import { Download } from "@/app/components/download";
import { Metadata } from "next";
import { Dudopost } from "@/app/components/dudopost";
import { getPost } from "@/data-access/get-post";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/urls";
import Image from "next/image";
import { RandomWord } from "@/app/components/random-word";
import { Color, COLORS } from "@/constants/colors";
import { ErrorFound } from "@/app/components/error-found";
import { dateFormatter } from "@/helpers/date-formatter";
import { ClockIcon, UserCircleIcon } from "lucide-react";
import { SharePage } from "@/app/components/share-page";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const { post } = await getPost({ slug });

  if (!post) {
    return {
      title: "Postagem não encontrada - Angolino",
      description:
        "A postagem que você está procurando não foi encontrada no nosso site.",
      alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}blog/${slug}` },
    };
  }

  return {
    title: `${post.title}`,
    description: `${post.title} - ${post.content.slice(0, 150)}...`,
    openGraph: {
      url: `${process.env.NEXT_PUBLIC_URL!}blog/${slug}`,
      type: "website",
      title: `${post.title}`,
      siteName: "Angolino",
      images: [`${process.env.NEXT_PUBLIC_URL_NAKED!}${post.coverUrl}`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title}`,
      description: `${post.title} - ${post.content.slice(0, 150)}...`,
      images: `${process.env.NEXT_PUBLIC_URL_NAKED!}${post.coverUrl}`,
    },
    keywords: [
      ...post.title.split(" ").map((word) => word.toLowerCase()),
      `${post.title.toLowerCase()} blog`,
      "dicionário angolano",
      "português de angola",
      "angolino",
    ].join(", "),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL!}blog/${post.slug}`,
    },
    authors: [
      { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
    ],
  };
}

export default async function PostPage(props: Props) {
  const { slug } = await props.params;
  const { post } = await getPost({ slug });

  if (!post) return redirect(ROUTES.home);

  const htmlOutput =
    "<p>" +
    post.content.replace(/\n\n/g, `</p><p>`).replace(/\n/g, "<br>") +
    "</p>";

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4 md:min-h-[70vh]">
        <h1 className="text-xl font-bold text-gray-700">{post.title}</h1>

        <div className="flex flex-wrap gap-2">
          {post.categories.map((category) => (
            <div
              key={category.id}
              className={`flex items-center gap-2 rounded-md border px-3 py-2 ${COLORS[category.slug as Color].border} ${COLORS[category.slug as Color].bg} }`}
            >
              <span
                className={`transition ${COLORS[category.slug as Color].text} flex items-center gap-1 text-sm`}
              >
                {COLORS[category.slug as Color].icon} {category.name}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <p className="flex items-center gap-1 text-sm font-semibold">
            <UserCircleIcon size={16} /> {post.author}
          </p>

          <p className="flex items-center gap-1 text-sm font-semibold">
            <ClockIcon size={16} />
            {dateFormatter(post.createdAt)}
          </p>
        </div>

        <Image
          src={post.coverUrl}
          alt={post.title}
          className="aspect-video w-full rounded-md object-cover"
          width={0}
          sizes="100vw"
          height={0}
        />

        <SharePage title={post.title} />

        <div
          className="grid gap-4"
          dangerouslySetInnerHTML={{ __html: htmlOutput }}
        />

        <ErrorFound />
        <Download />
      </div>

      <div className="grid gap-4 md:sticky md:top-[96px]">
        <RandomWord />
        <Dudopost />
      </div>
    </div>
  );
}
