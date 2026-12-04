import { useFormContext } from "react-hook-form";
import { UpsertPost } from "@/domains/blog/domain/post.schema";
import { PostCategories } from "@/app/[lang]/(pages)/blog/components/post-categories";
import { PostAuthor } from "@/app/[lang]/(pages)/blog/components/post-author";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SharePage } from "@/shared/ui/share-page";
import type { Category } from "@/domains/blog/domain/entities";
import { sanitizeContent } from "@/shared/helpers/sanitize-content";

interface PostPreviewProps {
  allCategories: Category[];
  userName?: string;
  userAvatar?: string | null;
}

export function PostPreview({
  allCategories,
  userName,
  userAvatar,
}: PostPreviewProps) {
  const { watch } = useFormContext<UpsertPost>();
  const {
    title,
    coverUrl,
    content,
    author,
    categories: selectedCatIds,
  } = watch();

  const selectedCategories = allCategories.filter((cat) => {
    if (!Array.isArray(selectedCatIds)) return false;
    return selectedCatIds.some((id) => Number(id) === cat.id);
  });

  return (
    <div className="mt-12 space-y-8 border-t border-gray-200 pt-12">
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-sm font-bold tracking-widest text-gray-400 uppercase">
          Pré-visualização (Design Real)
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog" },
              { label: title || "Título" },
            ]}
          />

          <h1 className="text-xl font-bold text-gray-700">
            {title || "Sem Título"}
          </h1>

          <PostCategories categories={selectedCategories} />

          <PostAuthor
            author={author || userName || "Autor"}
            avatarUrl={userAvatar}
            createdAt={new Date()}
          />

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt={title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-400">
                Aguardando imagem de capa...
              </div>
            )}
          </div>

          <SharePage title={title || ""} />

          <div className="flex h-24 w-full animate-pulse items-center justify-center rounded-lg bg-gray-50 text-[10px] font-bold tracking-widest text-gray-300 uppercase">
            Publicidade (Banner)
          </div>

          <div
            className="grid gap-4 overflow-hidden text-gray-700"
            style={{ whiteSpace: "pre-wrap" }}
            dangerouslySetInnerHTML={{
              __html: sanitizeContent(
                content || "O conteúdo do seu artigo aparecerá aqui...",
              ),
            }}
          />

          <div className="flex h-24 w-full animate-pulse items-center justify-center rounded-lg bg-gray-50 text-[10px] font-bold tracking-widest text-gray-300 uppercase">
            Publicidade (Banner)
          </div>
        </div>

        <div className="grid gap-4 md:sticky md:top-4">
          <div className="flex h-48 w-full animate-pulse flex-col items-center justify-center rounded-2xl bg-gray-50 p-4">
            <div className="mb-3 h-10 w-10 rounded-full bg-gray-200" />
            <div className="mb-4 h-3 w-32 rounded bg-gray-200" />
            <div className="w-full space-y-2">
              <div className="h-2 w-full rounded bg-gray-100" />
              <div className="h-2 w-full rounded bg-gray-100" />
              <div className="h-2 w-2/3 rounded bg-gray-100" />
            </div>
          </div>
          <div className="flex h-72 w-full animate-pulse items-center justify-center rounded-2xl bg-gray-50 font-mono text-[10px] font-bold tracking-widest text-gray-300 uppercase">
            Publicidade (Ads)
          </div>
          <div className="flex h-48 w-full animate-pulse flex-col gap-2 rounded-2xl bg-gray-50 p-4">
            <div className="mb-2 h-3 w-1/2 rounded bg-gray-200" />
            <div className="h-2 w-full rounded bg-gray-100" />
            <div className="h-2 w-full rounded bg-gray-100" />
            <div className="h-2 w-3/4 rounded bg-gray-100" />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-yellow-100 bg-yellow-50 p-4 text-center text-xs text-yellow-800 italic">
        Nota: Esta é uma simulação fiel do design do blog. Use-a para validar o
        alinhamento de imagens e hierarquia visual.
      </div>
    </div>
  );
}
