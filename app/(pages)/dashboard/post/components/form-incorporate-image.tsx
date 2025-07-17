"use client";

import Image from "next/image";
import { useState, useRef, FormEvent, ChangeEvent } from "react";
import { uploadFile } from "@/actions/upload-file";
import { FormSubmitButton } from "./form-submit-button";

interface ImageData {
  url: string;
  alt: string;
}

export function FormIncorporateImage() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleSubmitImage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || !file) return;
    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsLoading(true);
      const uploadedUrl = await uploadFile(formData, false);
      const alt = new FormData(formRef.current).get("description") as string;
      const newImage: ImageData = { url: uploadedUrl, alt };

      setImages([...images, newImage]);

      formRef.current.reset();

      setFile(null);
    } catch (error) {
      console.error("Erro ao enviar a imagem:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-md border border-gray-300 p-4">
      <form onSubmit={handleSubmitImage} ref={formRef} className="grid gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="description"
            className="text-sm font-medium text-gray-700"
          >
            Descrição *
          </label>

          <input
            id="description"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Digite a descrição da imagem"
            required
            autoComplete="off"
            type="text"
            minLength={1}
            name="description"
          />
        </div>

        <input
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          name="imageURL"
          required
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onChange={handleFileChange}
        />

        <FormSubmitButton isLoading={isLoading} />
      </form>

      <div className="flex flex-col gap-4">
        <p className="text-center text-xs text-gray-500">
          * Campos obrigatórios
        </p>

        {images.reverse().map((image, index) => (
          <div key={image.url + index} className="flex items-start gap-4">
            <Image
              src={image.url}
              alt={image.alt}
              className="aspect-video rounded-md object-cover"
              width={160}
              sizes="100vw"
              height={0}
            />
            <button
              className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
              onClick={() => {
                const copiedImage = `<div style="display: flex; justify-content: center; gap: 8px; flex-direction: column;align-items: center"><img alt="${image.alt}" src="${image.url}" style="max-width: 100%; height: auto; object-fit: contain; width: 100%; max-height: 500px;" /><span style="font-size: 10px; text-align: center">${image.alt}</span></div>`;
                navigator.clipboard.writeText(copiedImage);
              }}
            >
              Copiar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
