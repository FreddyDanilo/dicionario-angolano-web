"use client";

import { updateProfile } from "@/domains/users/actions/user.actions";
import { uploadFile } from "@/infrastructure/actions/upload.actions";
import { Save, Loader2, Camera, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/shared/ui/toast/toast-context";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

interface Props {
  user: {
    name: string | null;
    email: string;
    avatarUrl?: string | null;
  };
}

const ProfileFormSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z.string().optional().refine(val => !val || val.length >= 6, "A senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string().optional()
}).refine((data) => {
  if (data.password && data.password !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"]
});

type ProfileFormData = z.infer<typeof ProfileFormSchema>;

export function ProfileForm({ user }: Props) {
  const [isUploading, setIsUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    user.avatarUrl || null,
  );
  const router = useRouter();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(ProfileFormSchema),
    defaultValues: {
      name: user.name || "",
      email: user.email,
      password: "",
      confirmPassword: "",
    },
  });

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadFile(formData);
      if (res) {
        setAvatarUrl(res as string);
        toast.success("Foto de perfil carregada com sucesso.");
      }
    } catch (error) {
      toast.error("Erro ao carregar a foto de perfil.");
    }
    setIsUploading(false);
  };

  const onSubmit = async (data: ProfileFormData) => {
    const res = await updateProfile({
      name: data.name,
      email: data.email,
      password: data.password || undefined,
      avatarUrl: avatarUrl || undefined,
    });

    if (res.success) {
      toast.success("Perfil atualizado com sucesso!");
      router.refresh();
    } else {
      toast.error(res.message || "Erro ao atualizar perfil.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="border-b border-gray-100 bg-gray-50/30 p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Informações Pessoais
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Atualize o seu nome, e-mail e credenciais de acesso.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-6">
        <div className="flex flex-col items-center gap-4 border-b border-gray-100 pb-6 sm:flex-row">
          <div className="group relative">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-gray-100 bg-gray-50 transition-all group-hover:border-blue-100">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserIcon className="h-12 w-12 text-gray-300" />
              )}
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/20">
                  <Loader2 className="animate-spin text-white" size={24} />
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50 active:scale-95 disabled:opacity-50">
              <Camera size={16} className="text-gray-400" />
              {isUploading ? "A carregar..." : "Alterar Foto"}
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleAvatarUpload}
                disabled={isUploading}
              />
            </label>
            <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
              JPG, PNG ou GIF. Máx. 10MB.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Nome Completo
            </label>
            <input
              {...register("name")}
              type="text"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="O seu nome"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Endereço de E-mail
            </label>
            <input
              {...register("email")}
              type="email"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="seu@email.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <p className="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Alterar Senha
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">
                Nova Senha{" "}
                <span className="font-normal text-gray-400">(opcional)</span>
              </label>
              <input
                {...register("password")}
                type="password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">
                Confirmar Nova Senha
              </label>
              <input
                {...register("confirmPassword")}
                type="password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Save size={16} />
            )}
            Guardar Alterações
          </button>
        </div>
      </form>
    </div>
  );
}
