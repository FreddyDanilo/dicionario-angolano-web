"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CheckCircle2, XCircle, FileText, User as UserIcon, Clock } from "lucide-react";
import { approveRevision, rejectRevision } from "@/domains/dictionary/actions/revisions.actions";
import { useToast } from "@/shared/ui/toast/toast-context";
import { Modal } from "@/shared/ui/modal";
import { useRouter } from "next/navigation";
import { useSort } from "@/shared/hooks/use-sort";
import { SortableHeader } from "@/shared/ui/table/sortable-header";

interface Revision {
 id: string;
 word: string;
 payload: any;
 status: string;
 authorId: string;
 author: { name: string | null; email: string };
 comments: string | null;
 createdAt: Date;
}

export function RevisionsTable({ initialRevisions }: { initialRevisions: Revision[] }) {
 const [revisions, setRevisions] = useState(initialRevisions);
 const [selectedRevision, setSelectedRevision] = useState<Revision | null>(null);
 const [rejectComment, setRejectComment] = useState("");
 const [isRejecting, setIsRejecting] = useState(false);
 const toast = useToast();
 const router = useRouter();

 const { items: sortedRevisions, requestSort, sortConfig } = useSort(revisions, { key: "createdAt", direction: "desc" });

 const handleApprove = async (revision: Revision) => {
 if (!confirm(`Aprovar as alterações para a palavra "${revision.word}"?`)) return;

 try {
 const result = await approveRevision(revision.id, !!revision.payload.isEdit);
 if (result.success) {
 toast.success(result.message);
 setRevisions((prev) => prev.filter((r) => r.id !== revision.id));
 setSelectedRevision(null);
 router.refresh();
 } else {
 toast.error(result.message);
 }
 } catch (error) {
 toast.error("Erro ao aprovar revisão.");
 }
 };

 const handleReject = async () => {
 if (!selectedRevision) return;
 if (!rejectComment.trim()) {
 toast.error("Escreva um motivo para a rejeição.");
 return;
 }

 setIsRejecting(true);
 try {
 const result = await rejectRevision(selectedRevision.id, rejectComment);
 if (result.success) {
 toast.success(result.message);
 setRevisions((prev) => prev.filter((r) => r.id !== selectedRevision.id));
 setSelectedRevision(null);
 setRejectComment("");
 router.refresh();
 } else {
 toast.error(result.message);
 }
 } catch (error) {
 toast.error("Erro ao rejeitar revisão.");
 } finally {
 setIsRejecting(false);
 }
 };

 return (
 <div className="space-y-6">
 <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
 <table className="w-full text-left text-sm">
 <thead className="bg-gray-50/50 text-xs font-semibold uppercase text-gray-500">
 <tr>
 <SortableHeader label="Palavra" sortKey="word" currentSort={sortConfig} requestSort={requestSort} />
 <SortableHeader label="Autor" sortKey="authorId" currentSort={sortConfig} requestSort={requestSort} />
 <SortableHeader label="Data" sortKey="createdAt" currentSort={sortConfig} requestSort={requestSort} />
 <SortableHeader label="Tipo" sortKey="status" currentSort={sortConfig} requestSort={requestSort} />
 <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">Ações</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-gray-100">
 {sortedRevisions.length === 0 ? (
 <tr>
 <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhuma revisão encontrada.
                </td>
 </tr>
 ) : (
 sortedRevisions.map((rev) => (
 <tr key={rev.id} className="group transition-colors hover:bg-gray-50/50">
 <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">{rev.word}</td>
 <td className="whitespace-nowrap px-6 py-4">
 <div className="flex items-center gap-2">
 <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
 <UserIcon size={12} />
 </div>
 <span className="text-gray-600">{rev.author.name || rev.author.email}</span>
 </div>
 </td>
 <td className="whitespace-nowrap px-6 py-4 text-gray-500">
 <div className="flex items-center gap-2">
 <Clock size={14} />
 {format(new Date(rev.createdAt), "dd MMM yyyy, HH:mm", { locale: ptBR })}
 </div>
 </td>
 <td className="whitespace-nowrap px-6 py-4">
 <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
 rev.payload.isEdit ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
 }`}>
 {rev.payload.isEdit ? "Edição" : "Nova Criação"}
 </span>
 </td>
 <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right transition-colors group-hover:bg-gray-50/50">
 <button
 onClick={() => setSelectedRevision(rev)}
 className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
 >
 <FileText size={16} />
 Analisar
 </button>
 </td>
 </tr>
 ))
 )}
 </tbody>
 </table>
 </div>

 {selectedRevision && (
 <Modal onCloseModal={() => setSelectedRevision(null)}>
 <div className="w-full max-w-2xl rounded-2xl bg-white p-6 ">
 <h2 className="mb-4 text-xl font-bold text-gray-900">
 Análise de Revisão: {selectedRevision.word}
 </h2>
 <div className="space-y-6">
 <div className="rounded-lg bg-gray-50 p-4 font-mono text-xs text-gray-800 overflow-y-auto max-h-64">
 <pre>{JSON.stringify(selectedRevision.payload, null, 2)}</pre>
 </div>
 
 <div className="space-y-3 border-t border-gray-100 pt-4">
 <label className="block text-sm font-medium text-gray-700">Se pretender rejeitar, indique o motivo:</label>
 <textarea
 value={rejectComment}
 onChange={(e) => setRejectComment(e.target.value)}
 rows={3}
 className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
 placeholder="Ex: A separação silábica está incorreta..."
 />
 </div>

 <div className="flex justify-end gap-3 pt-4">
 <button
 onClick={() => setSelectedRevision(null)}
 className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
 >
 Cancelar
 </button>
 <button
 onClick={handleReject}
 disabled={isRejecting}
 className="flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
 >
 <XCircle size={18} />
 Rejeitar
 </button>
 <button
 onClick={() => handleApprove(selectedRevision)}
 className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
 >
 <CheckCircle2 size={18} />
 Aprovar & Publicar
 </button>
 </div>
 </div>
 </div>
 </Modal>
 )}
 </div>
 );
}
