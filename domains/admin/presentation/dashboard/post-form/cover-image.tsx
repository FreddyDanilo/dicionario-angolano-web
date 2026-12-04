import { useFormContext } from "react-hook-form";
import { ImagePlus, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import { uploadFile } from "@/infrastructure/actions/upload.actions";

export function PostCoverImage() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const coverUrl = watch("coverUrl");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const url = await uploadFile(formData);
      setValue("coverUrl", url, { shouldValidate: true });
    } catch (error) {
      console.error(error);
      alert("Erro ao fazer upload da imagem.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeImage = () => {
    setValue("coverUrl", "", { shouldValidate: true });
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Imagem de Capa{" "}
        <span className="ml-2 text-[10px] font-normal tracking-wider text-gray-400 uppercase">
          (Máx. 10MB)
        </span>
      </label>

      {coverUrl ? (
        <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50 md:max-w-md">
          <img
            src={coverUrl}
            alt="Preview da capa"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-gray-900 transition-colors hover:bg-gray-100"
              >
                Alterar
              </button>
              <button
                type="button"
                onClick={removeImage}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
              >
                Remover
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 transition-colors hover:border-blue-400 hover:bg-blue-50 md:max-w-md"
        >
          {isUploading ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <ImagePlus size={24} />
          )}
          <span className="text-xs font-medium">
            {isUploading ? "Fazendo upload..." : "Clique para selecionar capa"}
          </span>
        </button>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <input type="hidden" {...register("coverUrl")} />

      {errors.coverUrl && (
        <p className="mt-1 text-sm text-red-500">
          {errors.coverUrl.message as string}
        </p>
      )}
    </div>
  );
}
