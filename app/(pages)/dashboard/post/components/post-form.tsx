"use client";

import { usePostForm } from "@/hooks/use-post-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Category } from "@prisma/client";
import { useState, useEffect } from "react";
import { FormSubmitButton } from "./form-submit-button";
import { FormSelectCategories } from "./form-select-categories";
import { CircleCheckIcon, CircleXIcon } from "lucide-react";
import { PostDashboard } from "@/data-access/get-dashboard-post";
import { FormContent } from "./form-content";
import { generateSlug } from "@/helpers/generate-slug";
import { PostFormData, postSchema } from "@/schemas/post-schema";

interface Props {
  categories: Category[];
  post: PostDashboard | null;
}

export function PostForm({ categories, post }: Props) {
  const {
    handlePostFormSubmit,
    file,
    handleFileChange,
    successMessage,
    errorMessage,
  } = usePostForm();
  const [selectedCategories, setSelectedCategories] = useState<number[]>(
    post ? post.categories.map((item) => item.id) : [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const [generatedSlug, setGeneratedSlug] = useState(post?.slug ?? "");

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: post
      ? {
          id: post.id,
          author: post.author,
          content: post.content,
          resume: post.resume,
          title: post.title,
          slug: post.slug,
          coverUrl: post.coverUrl,
        }
      : {},
  });

  const title = watch("title");
  const content = watch("content");

  useEffect(() => {
    if (title && !post) {
      setGeneratedSlug(generateSlug(title));
    }
  }, [title, setValue, generatedSlug, post]);

  useEffect(() => {
    setValue("categories", selectedCategories);
  }, [selectedCategories, setValue]);

  const onSubmit = async (data: PostFormData) => {
    setIsLoading(true);
    try {
      await handlePostFormSubmit(
        { ...data, categories: selectedCategories, slug: generatedSlug },
        file,
      );

      setIsLoading(false);
    } catch (error) {
      console.error("Erro ao postar a postagem:", error);
    } finally {
      if (!errorMessage && !post) {
        reset();
        setSelectedCategories([]);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4 rounded-md border border-gray-300 p-4"
    >
      {successMessage && (
        <div className="flex items-center gap-2 rounded-md border border-green-300 bg-green-50 p-2">
          <CircleCheckIcon size={16} className="text-green-700" />
          <span className="text-green-700">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-md border border-red-300 bg-red-50 p-2">
          <CircleXIcon size={16} className="text-red-700" />
          <span className="text-red-700">{errorMessage}</span>
        </div>
      )}

      {!post && (
        <input {...register("slug")} type="hidden" value={generatedSlug} />
      )}

      <div className="grid gap-2">
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700"
        >
          Título *
        </label>

        <input
          {...register("title")}
          id="title"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Digite o título"
        />

        {errors.title && (
          <span className="text-sm text-red-500">{errors.title.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <label
          htmlFor="resume"
          className="block text-sm font-medium text-gray-700"
        >
          Resumo *
        </label>

        <input
          {...register("resume")}
          id="resume"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Digite o resumo"
        />

        {errors.resume && (
          <span className="text-sm text-red-500">{errors.resume.message}</span>
        )}
      </div>

      <FormContent
        register={register}
        setValue={setValue}
        errors={errors}
        value={content}
      />

      <div className="grid gap-1">
        <label
          htmlFor="author"
          className="block text-sm font-medium text-gray-700"
        >
          Autor *
        </label>
        <input
          {...register("author")}
          id="author"
          type="author"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Digite o autor"
        />
        {errors.author && (
          <span className="text-sm text-red-500">{errors.author.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <label className="block text-sm font-medium text-gray-700">
          Categorias *
        </label>

        <FormSelectCategories
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          categories={categories}
        />

        {errors.categories && (
          <span className="text-sm text-red-500">
            {errors.categories.message}
          </span>
        )}
      </div>

      {!post && (
        <div className="grid gap-2">
          <label
            htmlFor="coverUrl"
            className="text-sm font-medium text-gray-700"
          >
            Imagem de capa *
          </label>

          <input
            type="file"
            id="coverUrl"
            onChange={handleFileChange}
            required={!post}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      )}

      {content && (
        <div className="grid gap-2">
          <span className="text-sm font-medium text-gray-700">
            Pré visualização:
          </span>

          <div className="rounded-md border border-gray-300 p-4">
            <div
              className="grid gap-4"
              dangerouslySetInnerHTML={{
                __html: `<p>${content.replace(/\n\n/g, `</p><p>`).replace(/\n/g, "<br>")}</p>`,
              }}
            />
          </div>
        </div>
      )}

      <FormSubmitButton isLoading={isLoading} />

      <p className="text-center text-xs text-gray-500">* Campos obrigatórios</p>
    </form>
  );
}
