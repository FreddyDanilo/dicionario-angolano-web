"use client";

import { Role } from "@/lib/auth";
import {
  createUser,
  resetUserPassword,
  toggleUserStatus,
  updateUser,
  deleteUser,
} from "@/domains/users/actions/user.actions";
import {
  Check,
  Edit,
  Mail,
  Plus,
  RotateCcw,
  Shield,
  Trash2,
  User as UserIcon,
  UserX,
  X,
  Camera,
  Loader2,
} from "lucide-react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useToast } from "@/shared/ui/toast/toast-context";
import { Modal } from "@/shared/ui/modal";
import { ConfirmModal } from "./shared/confirm-modal";
import { uploadFile } from "@/infrastructure/actions/upload.actions";
import { Pagination } from "./shared/pagination";
import { useSort } from "@/shared/hooks/use-sort";
import { SortableHeader } from "@/shared/ui/table/sortable-header";

interface User {
  id: string;
  email: string;
  name: string | null;
  role: string;
  avatarUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export function UsersTable({
  initialUsers,
  totalPages,
  currentUserId,
  currentUserRole,
}: {
  initialUsers: User[];
  totalPages: number;
  currentUserId: string;
  currentUserRole: Role;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [users, setUsers] = useState<User[]>(initialUsers);

  const { items: sortedUsers, requestSort, sortConfig } = useSort(users, { key: "createdAt", direction: "desc" });

  const currentPage = Number(searchParams.get("page")) || 1;

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, value);
    });
    router.push(pathname + "?" + params.toString());
  };

  const handlePageChange = (page: number) => {
    updateUrl({ page: String(page) });
  };  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const roleFilter = searchParams.get("role") || "ALL";
  const statusFilter = searchParams.get("status") || "ALL";

  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchTerm) {
        if (params.get("search") !== searchTerm) {
          params.set("search", searchTerm);
          params.set("page", "1");
          router.push(`${pathname}?${params.toString()}`);
        }
      } else if (params.has("search")) {
        params.delete("search");
        params.set("page", "1");
        router.push(`${pathname}?${params.toString()}`);
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm, pathname, router, searchParams]);

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  const [isAdding, setIsAdding] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [passwordResetUser, setPasswordResetUser] = useState<User | null>(null);
  const [confirmToggle, setConfirmToggle] = useState<{
    user: User;
    isDeactivating: boolean;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<User | null>(null);

  const toast = useToast();

  const handleToggleStatus = async () => {
    if (!confirmToggle) return;
    const { user } = confirmToggle;
    const res = await toggleUserStatus(user.id);
    if (res.success) {
      setUsers(
        users.map((u) =>
          u.id === user.id
            ? { ...u, deletedAt: res.isDeactivated ? new Date() : null }
            : u,
        ),
      );
      setConfirmToggle(null);
      toast.success(res.isDeactivated ? "Utilizador desativado." : "Utilizador ativado.");
      router.refresh();
    } else {
      toast.error(res.message || "Erro ao alterar estado.");
    }
  };

  const handleDeleteUser = async () => {
    if (!confirmDelete) return;
    const res = await deleteUser(confirmDelete.id);
    if (res.success) {
      setUsers(users.filter((u) => u.id !== confirmDelete.id));
      setConfirmDelete(null);
      toast.success("Utilizador apagado permanentemente.");
      router.refresh();
    } else {
      toast.error(res.message || "Erro ao apagar utilizador.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="space-y-4 border-b border-gray-100 bg-gray-50/30 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Utilizadores do Sistema
          </h2>
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700"
          >
            <Plus size={16} />
            Novo Utilizador
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="min-w-[200px] flex-1">
            <input
              type="text"
              placeholder="Pesquisar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm transition-all outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => handleFilterChange("role", e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm transition-all outline-none focus:border-blue-500"
          >
            <option value="ALL">Todas as Roles</option>
            <option value="AUTHOR">Author</option>
            <option value="EDITOR">Editor</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm transition-all outline-none focus:border-blue-500"
          >
            <option value="ALL">Todos os Estados</option>
            <option value="ACTIVE">Ativo</option>
            <option value="DEACTIVATED">Desativado</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-100 bg-gray-50/30">
            <tr>
              <SortableHeader label="Utilizador" sortKey="name" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Role" sortKey="role" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Estado" sortKey="deletedAt" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Criado em" sortKey="createdAt" currentSort={sortConfig} requestSort={requestSort} />
              <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhum utilizador encontrado.
                </td>
              </tr>
            ) : (
              sortedUsers.map((user) => (
                <tr key={user.id} className="group transition-colors hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        {user.avatarUrl ? (
                          <img
                            key={user.avatarUrl}
                            src={`${user.avatarUrl}?t=${new Date(user.updatedAt || user.createdAt).getTime()}`}
                            alt={
                              user.name
                                ? `Fotografia de perfil de ${user.name}`
                                : "Fotografia de perfil do utilizador"
                            }
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full rounded-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display =
                                "none";
                              (
                                e.target as HTMLImageElement
                              ).parentElement!.classList.add("bg-gray-100");
                            }}
                          />
                        ) : (
                          <UserIcon size={20} />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {user.name || "Sem nome"}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Mail size={12} />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      <Shield size={12} />
                      {user.role}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    {user.deletedAt ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                        <UserX size={12} />
                        Desativado
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                        <Check size={12} />
                        Ativo
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString("pt-AO")}
                  </td>
                  <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right transition-colors group-hover:bg-gray-50">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setEditingUser(user)}
                        title="Editar Utilizador"
                        className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => setPasswordResetUser(user)}
                        title="Resetar Senha"
                        className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-orange-50 hover:text-orange-600"
                      >
                        <RotateCcw size={16} />
                      </button>

                      {user.id !== currentUserId ? (
                        <>
                          <button
                            onClick={() =>
                              setConfirmToggle({
                                user,
                                isDeactivating: !user.deletedAt,
                              })
                            }
                            title={user.deletedAt ? "Ativar" : "Desativar"}
                            className={`rounded-lg p-2 transition-colors text-gray-400 ${
                              user.deletedAt
                                ? "hover:bg-green-50 hover:text-green-600"
                                : "hover:bg-orange-50 hover:text-orange-600"
                            }`}
                          >
                            {user.deletedAt ? (
                              <Check size={16} />
                            ) : (
                              <X size={16} />
                            )}
                          </button>

                          {currentUserRole === "SUPER_ADMIN" && (
                            <button
                              onClick={() => setConfirmDelete(user)}
                              title="Apagar Permanentemente"
                              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </>
                      ) : (
                        <div
                          className="flex h-8 w-8 items-center justify-center text-gray-300"
                          title="Não podes desativar a ti mesmo"
                        >
                          <Shield size={14} className="opacity-50" />
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div className="border-t border-gray-100 p-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {isAdding && (
        <AddUserModal
          onClose={() => setIsAdding(false)}
          onAdded={() => router.refresh()}
        />
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSuccess={(updated) => {
            setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
            setEditingUser(null);
            router.refresh();
          }}
          isSuperAdmin={currentUserRole === "SUPER_ADMIN"}
        />
      )}

      {passwordResetUser && (
        <PasswordResetModal
          user={passwordResetUser}
          onClose={() => setPasswordResetUser(null)}
        />
      )}

      <ConfirmModal
        isOpen={!!confirmToggle}
        onClose={() => setConfirmToggle(null)}
        onConfirm={handleToggleStatus}
        title={
          confirmToggle?.isDeactivating
            ? "Desativar Utilizador"
            : "Reativar Utilizador"
        }
        message={`Tens a certeza que desejas ${confirmToggle?.isDeactivating ? "desativar" : "reativar"} a conta de ${confirmToggle?.user.name}?`}
        type={confirmToggle?.isDeactivating ? "warning" : "info"}
        confirmText={confirmToggle?.isDeactivating ? "Desativar" : "Reativar"}
      />

      <ConfirmModal
        isOpen={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDeleteUser}
        title="Apagar Utilizador"
        message={`Esta ação é permanente. Tens a certeza que desejas apagar definitivamente a conta de ${confirmDelete?.name}?`}
        type="danger"
        confirmText="Apagar Permanentemente"
      />
    </div>
  );
}

function AddUserModal({
  onClose,
  onAdded,
}: {
  onClose: () => void;
  onAdded: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const toast = useToast();

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await uploadFile(formData);
      if (res) setAvatarUrl(res as string);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar a foto.");
      setPreviewUrl(null);
    }
    setIsUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const res = await createUser({
      email: formData.get("email") as string,
      name: formData.get("name") as string,
      password: formData.get("password") as string,
      role: formData.get("role") as Role,
      avatarUrl: avatarUrl || undefined,
    });
    if (res.success) {
      toast.success("Utilizador criado com sucesso!");
      onAdded();
      onClose();
    } else {
      setError(res.message || "Erro desconhecido");
      setLoading(false);
    }
  };

  return (
    <Modal onCloseModal={onClose}>
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-gray-100 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Novo Utilizador</h3>
            <p className="text-xs text-gray-500">
              Cria um novo membro na equipa.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="group relative">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-200 bg-gray-50">
                {previewUrl || avatarUrl ? (
                  <img
                    src={previewUrl || avatarUrl!}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-8 w-8 text-gray-300" />
                )}
                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/20">
                    <Loader2 className="animate-spin text-white" size={20} />
                  </div>
                )}
              </div>
              <label className="absolute -right-1 -bottom-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700">
                <Camera size={14} />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
            <span className="text-xs font-medium text-gray-500">
              Foto de Perfil
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                Nome Completo
              </label>
              <input
                name="name"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                placeholder="Ex: João Lourenço"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                Email Corporativo
              </label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                placeholder="email@dicionarioangolano.com"
              />
            </div>
            <div>
              <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                Senha Inicial
              </label>
              <input
                name="password"
                type="password"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                Nível de Acesso (Role)
              </label>
              <select
                name="role"
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-3 text-sm font-medium outline-none focus:border-blue-500"
              >
                <option value="AUTHOR">Author</option>
                <option value="EDITOR">Editor</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-600">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-6 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "A criar..." : "Criar Utilizador"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

function EditUserModal({
  user,
  onClose,
  onSuccess,
  isSuperAdmin,
}: {
  user: User;
  onClose: () => void;
  onSuccess: (updated: User) => void;
  isSuperAdmin: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(user.avatarUrl);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const toast = useToast();

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await uploadFile(formData);
      if (res) setAvatarUrl(res as string);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar a foto.");
      setPreviewUrl(null);
    }
    setIsUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const data: any = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      role: formData.get("role") as Role,
      avatarUrl: avatarUrl,
    };

    const res = await updateUser(user.id, data);
    if (res.success) {
      toast.success("Perfil atualizado com sucesso!");
      onSuccess({ ...user, ...data });
    } else {
      setError(res.message || "Erro ao atualizar");
      setLoading(false);
    }
  };

  return (
    <Modal onCloseModal={onClose}>
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-gray-100 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Editar Perfil</h3>
            <p className="text-xs text-gray-500">
              Altera os dados de {user.name}.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="group relative">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-blue-50 bg-gray-50">
                {previewUrl || avatarUrl ? (
                  <img
                    src={previewUrl || avatarUrl!}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-10 w-10 text-gray-300" />
                )}
                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/20">
                    <Loader2 className="animate-spin text-white" size={24} />
                  </div>
                )}
              </div>
              <label className="absolute right-0 bottom-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition-all hover:bg-blue-700 active:scale-90">
                <Camera size={16} />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
              Nome Completo
            </label>
            <input
              name="name"
              defaultValue={user.name || ""}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
              Email
            </label>
            <input
              name="email"
              type="email"
              defaultValue={user.email}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
              Função (Role)
            </label>
            <select
              name="role"
              defaultValue={user.role}
              disabled={user.role === "SUPER_ADMIN"}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-blue-500 disabled:bg-gray-50"
            >
              <option value="AUTHOR">Author</option>
              <option value="EDITOR">Editor</option>
              <option value="ADMIN">Admin</option>
              {isSuperAdmin && user.role !== "SUPER_ADMIN" && (
                <option value="SUPER_ADMIN">Super Admin</option>
              )}
              {user.role === "SUPER_ADMIN" && (
                <option value="SUPER_ADMIN">Super Admin</option>
              )}
            </select>
          </div>

          {error && (
            <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-600">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-6 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "A guardar..." : "Guardar Alterações"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

function PasswordResetModal({
  user,
  onClose,
}: {
  user: User;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const pass = formData.get("password") as string;
    const confirm = formData.get("confirmPassword") as string;

    if (pass !== confirm) {
      setError("As senhas não coincidem.");
      setLoading(false);
      return;
    }

    const res = await resetUserPassword(user.id, pass);
    if (res.success) {
      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } else {
      setError(res.message || "Erro ao resetar senha");
      setLoading(false);
    }
  };

  return (
    <Modal onCloseModal={onClose}>
      <div className="w-full max-w-sm overflow-hidden rounded-xl border border-gray-100 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-6">
          <h3 className="flex-1 text-center text-lg font-bold text-gray-900">
            Resetar Senha
          </h3>
          {!success && (
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <div className="p-6">
          {success ? (
            <div className="space-y-4 py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Check size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900">Sucesso!</h4>
              <p className="text-sm text-gray-500">
                A senha de {user.name} foi alterada corretamente.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="mb-4 text-sm text-gray-500">
                Define uma nova senha para <strong>{user.email}</strong>.
              </p>
              <div>
                <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                  Nova Senha
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  autoFocus
                  className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="text-xs font-bold tracking-wider text-gray-700 uppercase">
                  Confirmar Nova Senha
                </label>
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-600">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-2 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-orange-700 disabled:opacity-50"
                >
                  {loading ? "A processar..." : "Atualizar Senha"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 text-xs font-medium text-gray-500 transition-colors hover:text-gray-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
}
