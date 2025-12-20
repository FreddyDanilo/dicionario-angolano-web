"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  PlusCircle,
  List,
  ChevronDown,
  Lightbulb,
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

export function Sidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    posts: true,
    words: true,
  });

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isActive = (path: string) => pathname === path;
  const isChildActive = (basePath: string) => pathname.startsWith(basePath);

  return (
    <aside className="flex min-h-screen w-96 flex-col border-r border-gray-200 bg-white text-gray-900">
      <nav className="flex-1 space-y-2 overflow-y-auto p-4">
        <Link
          href="/dashboard"
          className={clsx(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
            isActive("/dashboard")
              ? "bg-gray-100 text-gray-900"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
          )}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Visão Geral</span>
        </Link>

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
                  ? "text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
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
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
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
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                >
                  <PlusCircle size={16} />
                  <span>Novo Artigo</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div>
          <button
            onClick={() => toggleMenu("words")}
            className={clsx(
              "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors",
              isChildActive("/dashboard/words")
                ? "text-gray-900"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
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
      </nav>
    </aside>
  );
}
