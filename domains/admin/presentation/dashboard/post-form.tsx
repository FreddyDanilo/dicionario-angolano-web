"use client";

import { upsertPost } from "@/domains/blog/actions/post.actions";
import { UpsertPost, UpsertPostSchema } from "@/domains/blog/domain/post.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Category } from "@/domains/blog/domain/entities";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { PostGeneralInfo } from "./post-form/general-info";
import { PostCoverImage } from "./post-form/cover-image";
import { PostCategorySelector } from "./post-form/category-selector";
import { PostContentEditor } from "./post-form/content-editor";
import { PostPreview } from "./post-form/post-preview";
import { useToast } from "@/shared/ui/toast/toast-context";

export function PostForm({
  initialData,
  categories,
  userName,
  userAvatar,
}: {
  initialData?: Partial<UpsertPost>;
  categories: Category[];
  userName?: string;
  userAvatar?: string | null;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const methods = useForm<UpsertPost>({
    resolver: zodResolver(UpsertPostSchema),
    defaultValues: initialData || {
      title: "",
      coverUrl: "",
      resume: "",
      content: "",
      categories: [],
    },
  });

  const onSubmit = async (data: UpsertPost) => {
    setIsSubmitting(true);
    try {
      await upsertPost(data);
      toast.success("Artigo salvo com sucesso!");
      router.push("/dashboard/posts");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Erro ao salvar artigo");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid gap-6 rounded-xl border border-gray-100 bg-white p-6">
          <PostGeneralInfo />
          <PostCoverImage />
          <PostCategorySelector categories={categories} />
          <PostContentEditor />
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Salvando...
              </>
            ) : (
              <>
                <Save size={20} />
                Salvar Artigo
              </>
            )}
          </button>
        </div>

        <PostPreview
          allCategories={categories}
          userName={userName}
          userAvatar={userAvatar}
        />
      </form>
    </FormProvider>
  );
}
