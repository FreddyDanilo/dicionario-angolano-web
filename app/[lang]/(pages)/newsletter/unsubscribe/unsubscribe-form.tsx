"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { unsubscribe } from "@/domains/users/actions/newsletter.actions";
import { MailX, CheckCircle2, AlertCircle } from "lucide-react";

export function UnsubscribeForm() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const result = await unsubscribe(email);
      if (result.success) {
        setStatus("success");
        setMessage(result.message);
      } else {
        setStatus("error");
        setMessage(result.message);
      }
    } catch (error) {
      setStatus("error");
      setMessage("Ocorreu um erro ao cancelar a subscrição.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full bg-emerald-100 p-4 text-emerald-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Subscrição Cancelada</h2>
        <p className="text-gray-500">{message}</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8">
      <div className="mb-6 flex flex-col items-center justify-center text-center">
        <div className="mb-4 rounded-full bg-red-100 p-4 text-red-600">
          <MailX size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Cancelar Subscrição</h2>
        <p className="mt-2 text-sm text-gray-500">
          Insere o teu e-mail abaixo para deixares de receber as nossas atualizações. Os teus dados serão apagados permanentemente.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="sr-only">E-mail</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="O teu e-mail"
            className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none transition-colors focus:border-red-500 focus:ring-1 focus:ring-red-500"
          />
        </div>

        {status === "error" && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            <AlertCircle size={16} />
            <p>{message}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-lg bg-red-600 px-4 py-3 font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
        >
          {status === "loading" ? "A processar..." : "Cancelar Subscrição"}
        </button>
      </form>
    </div>
  );
}
