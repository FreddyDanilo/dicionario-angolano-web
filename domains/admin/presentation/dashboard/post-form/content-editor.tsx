import { useFormContext } from "react-hook-form";
import { Copy, ImagePlus, Loader2, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { uploadFile, getUploadedMedia } from "@/infrastructure/actions/upload.actions";

interface UploadedImage {
  id: string;
  url: string;
  name: string;
  snippet: string;
}

export function PostContentEditor() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [isUploading, setIsUploading] = useState(false);
  const [imageTitle, setImageTitle] = useState("");
  const [history, setHistory] = useState<UploadedImage[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getUploadedMedia().then((media) => {
      setHistory(media as UploadedImage[]);
    });
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!imageTitle.trim()) {
      alert("Por favor, dê um título à imagem antes de carregar.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const url = await uploadFile(formData, true, imageTitle);

      const snippet = `<div style="display: flex; justify-content: center; gap: 8px; flex-direction: column;align-items: center">
  <img alt="${imageTitle}" src="${url}" style="max-width: 100%; height: auto; object-fit: contain; width: 100%; max-height: 500px;" />
  <span style="font-size: 10px; text-align: center">${imageTitle}</span>
</div>`;

      const newImage: UploadedImage = {
        id: url.split("/").pop() || Math.random().toString(36).substr(2, 9),
        url,
        name: imageTitle,
        snippet,
      };

      setHistory([newImage, ...history]);
      setImageTitle("");
    } catch (error) {
      console.error(error);
      alert("Erro ao fazer upload da imagem.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const copyToClipboard = (snippet: string, id: string) => {
    navigator.clipboard.writeText(snippet);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-blue-900">
                Ferramenta de Imagens
              </h3>
              <p className="text-xs text-blue-700">
                Obrigatório dar um título antes de carregar o arquivo.{" "}
                <span className="ml-1 text-[10px] font-bold tracking-wider text-blue-400 uppercase">
                  (Máx. 10MB)
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Título/Legenda da imagem..."
              value={imageTitle}
              onChange={(e) => setImageTitle(e.target.value)}
              className="flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading || !imageTitle.trim()}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-700 disabled:bg-blue-300 disabled:opacity-50"
            >
              {isUploading ? (
                <Loader2 className="animate-spin" size={14} />
              ) : (
                <ImagePlus size={14} />
              )}
              {isUploading ? "Carregando..." : "Carregar Foto"}
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {history.length > 0 && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between border-t border-blue-100 pt-3">
              <span className="text-[10px] font-bold tracking-wider text-blue-800 uppercase">
                Histórico de Uploads ({history.length})
              </span>
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-[10px] font-semibold text-red-500 hover:text-red-700"
              >
                Limpar Histórico
              </button>
            </div>
            <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
              {history.map((img) => (
                <div
                  key={img.id}
                  className="rounded-lg border border-blue-200 bg-white p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="max-w-[200px] truncate text-[10px] font-bold text-gray-700">
                      {img.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(img.snippet, img.id)}
                      className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:text-blue-800"
                    >
                      {copiedId === img.id ? (
                        <Check size={12} />
                      ) : (
                        <Copy size={12} />
                      )}
                      {copiedId === img.id ? "Copiado!" : "Copiar Código"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded border border-gray-100 bg-gray-50 p-2 text-[9px] text-gray-500">
                    {img.snippet}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Resumo
          </label>
          <textarea
            {...register("resume")}
            rows={3}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            placeholder="Breve resumo do artigo..."
          />
          {errors.resume && (
            <p className="mt-1 text-sm text-red-500">
              {errors.resume.message as string}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Conteúdo
          </label>
          <textarea
            {...register("content")}
            rows={20}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            placeholder="Cole aqui o texto e os snippets de imagem..."
          />
          {errors.content && (
            <p className="mt-1 text-sm text-red-500">
              {errors.content.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
