"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Trash2, Users } from "lucide-react";
import { updateNewsletterSubscriber, deleteSubscriberPermanent } from "@/domains/newsletter/actions/newsletter.actions";
import { useToast } from "@/shared/ui/toast/toast-context";
import { useRouter } from "next/navigation";
import { useSort } from "@/shared/hooks/use-sort";
import { SortableHeader } from "@/shared/ui/table/sortable-header";

interface Subscriber {
  id: string;
  email: string;
  status: string;
  createdAt: Date;
}

export function NewsletterTable({ initialSubscribers }: { initialSubscribers: Subscriber[] }) {
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const toast = useToast();
  const router = useRouter();

  const { items: sortedSubscribers, requestSort, sortConfig } = useSort(subscribers, { key: "createdAt", direction: "desc" });

  const handleDelete = async (id: string, email: string) => {
    if (!confirm(`Tens a certeza que queres apagar o subscritor "${email}"?`)) return;

    setIsProcessing(id);
    try {
      const result = await deleteSubscriberPermanent(id);
      if (result.success) {
        toast.success(result.message);
        setSubscribers((prev) => prev.filter((s) => s.id !== id));
        router.refresh();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Erro ao apagar subscritor.");
    } finally {
      setIsProcessing(null);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    setIsProcessing(id);
    const newStatus = currentStatus === "activated" ? "deactivated" : "activated";
    try {
      const result = await updateNewsletterSubscriber(id, { status: newStatus });
      if (result.success) {
        toast.success(result.message);
        setSubscribers((prev) =>
          prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
        );
        router.refresh();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Erro ao atualizar status do subscritor.");
    } finally {
      setIsProcessing(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50/50 text-xs font-semibold uppercase text-gray-500">
            <tr>
              <SortableHeader label="Email" sortKey="email" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Data de Subscrição" sortKey="createdAt" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Estado" sortKey="status" currentSort={sortConfig} requestSort={requestSort} />
              <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedSubscribers.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhuma subscrição encontrada.
                </td>
              </tr>
            ) : (
              sortedSubscribers.map((sub) => (
                <tr key={sub.id} className="group transition-colors hover:bg-gray-50/50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">{sub.email}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    {format(new Date(sub.createdAt), "dd MMM yyyy", { locale: ptBR })}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      sub.status === "activated" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                    }`}>
                      {sub.status === "activated" ? "Ativo" : "Inativo"}
                    </span>
                  </td>
                  <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right transition-colors group-hover:bg-gray-50/50">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleToggleStatus(sub.id, sub.status)}
                        disabled={isProcessing === sub.id}
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50 ${
                          sub.status === "activated"
                            ? "border-orange-200 bg-orange-50 text-orange-600 hover:bg-orange-100"
                            : "border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                        }`}
                      >
                        {sub.status === "activated" ? "Desativar" : "Ativar"}
                      </button>
                      <button
                        onClick={() => handleDelete(sub.id, sub.email)}
                        disabled={isProcessing === sub.id}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                        Apagar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
