"use client";

import { Link } from "@/shared/ui/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  PlusCircle,
  List,
  ChevronDown,
  Lightbulb,
  Users,
  User,
  LogOut,
  Mail,
  SearchX,
  FileCheck2,
  PenTool
} from "lucide-react";
import { logout } from "@/domains/users/actions/user.actions";
import { useState } from "react";
import clsx from "clsx";
import { type Role, ROLE_HIERARCHY } from "@/lib/auth";

interface SidebarProps {
  role: Role;
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    posts: true,
    words: true,
    moderation: true,
    newsletter: true,
  });

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isActive = (path: string) => pathname === path;
  const isChildActive = (basePath: string) => pathname.startsWith(basePath);

  const canSeePosts = ROLE_HIERARCHY[role] >= ROLE_HIERARCHY.AUTHOR;
  const canSeeWords = ROLE_HIERARCHY[role] >= ROLE_HIERARCHY.EDITOR;
  const canSeeSuggestions = ROLE_HIERARCHY[role] >= ROLE_HIERARCHY.ADMIN;
  const canSeeUsers = role === "SUPER_ADMIN";

  return (
    <aside className="sticky top-0 flex h-screen min-h-screen w-96 flex-col border-r border-gray-100 bg-gray-50/30 text-gray-900">
      <nav className="flex-1 space-y-2 overflow-y-auto p-4">
        <Link
          href="/dashboard"
          className={clsx(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
            isActive("/dashboard")
              ? "border border-gray-200/50 bg-white text-gray-900"
              : "text-gray-500 hover:bg-white hover:text-gray-900",
          )}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Visão Geral</span>
        </Link>

        {canSeePosts && (
          <div className="pt-4">
            <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Conteúdo
            </p>

            <div>
              <button
                onClick={() => toggleMenu("posts")}
                className={clsx(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors",
                  isChildActive("/dashboard/posts")
                    ? "font-medium text-gray-900"
                    : "text-gray-500 hover:bg-white hover:text-gray-900",
                )}
              >
                <div className="flex items-center gap-3">
                  <FileText size={20} />
                  <span className="font-medium">Artigos</span>
                </div>
                <ChevronDown
                  size={16}
                  className={clsx(
                    "transition-transform duration-200",
                    openMenus.posts ? "rotate-180" : "",
                  )}
                />
              </button>

              {openMenus.posts && (
                <div className="mt-1 ml-4 space-y-1 border-l border-gray-200 pl-4">
                  <Link
                    href="/dashboard/posts"
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive("/dashboard/posts")
                        ? "border border-gray-200/50 bg-white text-gray-900"
                        : "text-gray-500 hover:bg-white hover:text-gray-900",
                    )}
                  >
                    <List size={16} />
                    <span>Todos Artigos</span>
                  </Link>
                  <Link
                    href="/dashboard/posts/add"
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive("/dashboard/posts/add")
                        ? "border border-gray-200/50 bg-white text-gray-900"
                        : "text-gray-500 hover:bg-white hover:text-gray-900",
                    )}
                  >
                    <PlusCircle size={16} />
                    <span>Novo Artigo</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {canSeeWords && (
          <div>
            <button
              onClick={() => toggleMenu("words")}
              className={clsx(
                "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors",
                isChildActive("/dashboard/words")
                  ? "font-medium text-gray-900"
                  : "text-gray-500 hover:bg-white hover:text-gray-900",
              )}
            >
              <div className="flex items-center gap-3">
                <BookOpen size={20} />
                <span className="font-medium">Dicionário</span>
              </div>
              <ChevronDown
                size={16}
                className={clsx(
                  "transition-transform duration-200",
                  openMenus.words ? "rotate-180" : "",
                )}
              />
            </button>

            {openMenus.words && (
              <div className="mt-1 ml-4 space-y-1 border-l border-gray-200 pl-4">
                <Link
                  href="/dashboard/words"
                  className={clsx(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                    isActive("/dashboard/words")
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                >
                  <List size={16} />
                  <span>Todas Palavras</span>
                </Link>
                <Link
                  href="/dashboard/words/add"
                  className={clsx(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                    isActive("/dashboard/words/add")
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                >
                  <PlusCircle size={16} />
                  <span>Nova Palavra</span>
                </Link>
              </div>
            )}
          </div>
        )}

        {canSeeWords && (
          <div className="pt-4">
            <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Moderação & Analíticas
            </p>
            <Link
              href="/dashboard/revisions"
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                isActive("/dashboard/revisions")
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <FileCheck2 size={20} />
              <span className="font-medium">Fila de Revisão</span>
            </Link>
            {canSeeSuggestions && (
              <Link
                href="/dashboard/failed-searches"
                className={clsx(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                  isActive("/dashboard/failed-searches")
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                <SearchX size={20} />
                <span className="font-medium">Sem Resultados</span>
              </Link>
            )}
            {canSeeSuggestions && (
              <Link
                href="/dashboard/suggestions"
                className={clsx(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                  isActive("/dashboard/suggestions")
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                <Lightbulb size={20} />
                <span className="font-medium">Sugestões</span>
              </Link>
            )}
          </div>
        )}

        {canSeeUsers && (
          <div className="pt-4">
            <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Administração
            </p>
            <Link
              href="/dashboard/users"
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                isActive("/dashboard/users")
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <Users size={20} />
              <span className="font-medium">Utilizadores</span>
            </Link>
            <div>
              <button
                onClick={() => toggleMenu("newsletter")}
                className={clsx(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors",
                  isChildActive("/dashboard/newsletter")
                    ? "font-medium text-gray-900"
                    : "text-gray-500 hover:bg-white hover:text-gray-900",
                )}
              >
                <div className="flex items-center gap-3">
                  <Mail size={20} />
                  <span className="font-medium">Newsletter</span>
                </div>
                <ChevronDown
                  size={16}
                  className={clsx(
                    "transition-transform duration-200",
                    openMenus.newsletter ? "rotate-180" : "",
                  )}
                />
              </button>

              {openMenus.newsletter && (
                <div className="mt-1 ml-4 space-y-1 border-l border-gray-200 pl-4">
                  <Link
                    href="/dashboard/newsletter"
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive("/dashboard/newsletter")
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    )}
                  >
                    <Users size={16} />
                    <span>Gerenciar</span>
                  </Link>
                  <Link
                    href="/dashboard/newsletter/compose"
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive("/dashboard/newsletter/compose")
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    )}
                  >
                    <PenTool size={16} />
                    <span>Nova Campanha</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4">
          <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Conta
          </p>
          <Link
            href="/dashboard/profile"
            className={clsx(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
              isActive("/dashboard/profile")
                ? "bg-gray-100 text-gray-900"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
            )}
          >
            <User size={20} />
            <span className="font-medium">O meu Perfil</span>
          </Link>
          <button
            onClick={() => logout()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut size={20} />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
