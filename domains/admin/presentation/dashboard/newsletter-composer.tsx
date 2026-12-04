"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2 } from "lucide-react";
import { sendNewsletter } from "@/domains/users/actions/newsletter.actions";
import { useToast } from "@/shared/ui/toast/toast-context";
import { useRouter } from "next/navigation";

const ComposerSchema = z.object({
 subject: z.string().min(5, "O assunto deve ter pelo menos 5 caracteres"),
 content: z.string().min(20, "O conteúdo deve ter pelo menos 20 caracteres"),
});

type ComposerData = z.infer<typeof ComposerSchema>;

export function NewsletterComposer() {
 const [isSending, setIsSending] = useState(false);
 const toast = useToast();
 const router = useRouter();

 const {
 register,
 handleSubmit,
 formState: { errors },
 } = useForm<ComposerData>({
 resolver: zodResolver(ComposerSchema),
 defaultValues: {
 subject: "",
 content: "",
 },
 });

 const onSubmit = async (data: ComposerData) => {
 setIsSending(true);
 try {
 const result = await sendNewsletter(data);
 if (result.success) {
 toast.success(result.message);
 router.push("/dashboard/newsletter");
 } else {
 toast.error(result.message);
 }
 } catch (error) {
 toast.error("Ocorreu um erro ao enviar a newsletter.");
 } finally {
 setIsSending(false);
 }
 };

 return (
 <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-xl border border-gray-100 bg-white p-6 ">
 <div>
 <label className="mb-2 block text-sm font-medium text-gray-700">
 Assunto do Email
 </label>
 <input
 {...register("subject")}
 className={`w-full rounded-lg border p-3 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
 errors.subject ? "border-red-500" : "border-gray-200"
 }`}
 placeholder="Ex: Novas palavras de Angola que precisas conhecer!"
 />
 {errors.subject && (
 <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>
 )}
 </div>

 <div>
 <label className="mb-2 block text-sm font-medium text-gray-700">
 Conteúdo do Email (HTML/Texto)
 </label>
 <textarea
 {...register("content")}
 rows={12}
 className={`w-full rounded-lg border p-4 font-mono text-sm outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
 errors.content ? "border-red-500" : "border-gray-200"
 }`}
 placeholder="<h1>Olá!</h1><p>Esta semana adicionámos 50 palavras novas...</p>"
 />
 {errors.content && (
 <p className="mt-1 text-sm text-red-500">{errors.content.message}</p>
 )}
 </div>

 <div className="flex items-center justify-end border-t border-gray-100 pt-6">
 <button
 type="button"
 onClick={() => router.back()}
 className="mr-4 text-sm font-medium text-gray-600 hover:text-gray-900"
 >
 Cancelar
 </button>
 <button
 type="submit"
 disabled={isSending}
 className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
 >
 {isSending ? (
 <Loader2 className="animate-spin" size={18} />
 ) : (
 <Send size={18} />
 )}
 {isSending ? "Enviando..." : "Enviar Campanha"}
 </button>
 </div>
 </form>
 );
}
