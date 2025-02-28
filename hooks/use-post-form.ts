import { uploadFile } from "@/actions/upload-file";
import { upsertPost } from "@/actions/upsert-post";
import { ChangeEvent, useState } from "react";

interface PostFormData {
  title: string;
  content: string;
  slug: string;
  author: string;
  categories: number[];
}

export function usePostForm() {
  const [file, setFile] = useState<File | null>(null);
  const [successMessage, setIsSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handlePostFormSubmit = async (
    data: PostFormData,
    file: File | null,
  ) => {
    setIsSuccess(null);
    setErrorMessage(null);

    try {
      let coverUrl = "";

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        coverUrl = await uploadFile(formData);
      }

      await upsertPost({ ...data, coverUrl });

      setIsSuccess("Postagem feita com sucesso");
    } catch (error) {
      console.error("Erro ao postar a postagem:", error);
      setErrorMessage("Erro ao criar a postagem. Tente novamente mais tarde.");
    }
  };

  return {
    handlePostFormSubmit,
    file,
    handleFileChange,
    successMessage,
    errorMessage,
  };
}
