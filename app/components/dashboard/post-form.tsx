"use client";

import { upsertPost } from "@/actions/upsert-post";
import { UpsertPost, UpsertPostSchema } from "@/schemas/upsert-post-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Category } from "@prisma/client";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { PostGeneralInfo } from "./post-form/general-info";
import { PostCoverImage } from "./post-form/cover-image";
import { PostCategorySelector } from "./post-form/category-selector";
import { PostContentEditor } from "./post-form/content-editor";

export function PostForm({
  initialData,
  categories,
}: {
  initialData?: Partial<UpsertPost>;
  categories: Category[];
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<UpsertPost>({
    resolver: zodResolver(UpsertPostSchema),
    defaultValues: initialData || {
      title: "",
      slug: "",
      author: "",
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
      router.push("/dashboard/posts");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar post");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="max-w-4xl space-y-8"
      >
        <div className="grid gap-6 rounded-xl border border-gray-200 bg-white p-6">
          <PostGeneralInfo />
          <PostCoverImage />
          <PostCategorySelector categories={categories} />
          <PostContentEditor />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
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
      </form>
    </FormProvider>
  );
}
