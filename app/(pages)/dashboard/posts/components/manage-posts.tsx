"use client";

import { useState, useMemo } from "react";
import { DashboardPost } from "@/data-access/get-dashboard-posts";
import { deletePost } from "@/actions/delete-post";
import {
  Search,
  Plus,
  Trash2,
  Edit,
  Calendar,
  User,
  Tag,
  FileText,
  ChevronUpIcon,
  ChevronDownIcon,
  Eye,
  CircleCheckIcon,
  CircleXIcon,
} from "lucide-react";
import Link from "next/link";

interface ManagePostsProps {
  posts: DashboardPost[];
}

type SortField = "title" | "author" | "createdAt" | "categories";
type SortDirection = "asc" | "desc";

export function ManagePosts({ posts }: ManagePostsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const itemsPerPage = 10;

  const totalPosts = posts.length;
  const uniqueAuthors = new Set(posts.map((post) => post.author)).size;
  const postsWithCategories = posts.filter(
    (p) => p.categories.length > 0,
  ).length;
  const thisMonthPosts = posts.filter((p) => {
    const postDate = new Date(p.createdAt);
    const now = new Date();
    return (
      postDate.getMonth() === now.getMonth() &&
      postDate.getFullYear() === now.getFullYear()
    );
  }).length;

  const stats = [
    {
      label: "Total de Posts",
      value: totalPosts,
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "Autores Únicos",
      value: uniqueAuthors,
      icon: User,
      color: "bg-green-500",
    },
    {
      label: "Posts com Categoria",
      value: postsWithCategories,
      icon: Tag,
      color: "bg-purple-500",
    },
    {
      label: "Este Mês",
      value: thisMonthPosts,
      icon: Calendar,
      color: "bg-orange-500",
    },
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        post.title.toLowerCase().includes(searchLower) ||
        post.author.toLowerCase().includes(searchLower) ||
        post.categories.some((cat) =>
          cat.name.toLowerCase().includes(searchLower),
        )
      );
    });
  }, [posts, searchTerm]);

  const sortedPosts = useMemo(() => {
    return [...filteredPosts].sort((a, b) => {
      let valueA: string | number | Date;
      let valueB: string | number | Date;

      switch (sortField) {
        case "title":
          valueA = a.title.toLowerCase();
          valueB = b.title.toLowerCase();
          break;
        case "author":
          valueA = a.author.toLowerCase();
          valueB = b.author.toLowerCase();
          break;
        case "createdAt":
          valueA = new Date(a.createdAt);
          valueB = new Date(b.createdAt);
          break;
        case "categories":
          valueA = a.categories.length;
          valueB = b.categories.length;
          break;
        default:
          valueA = a.title.toLowerCase();
          valueB = b.title.toLowerCase();
      }

      if (sortDirection === "asc") {
        return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
      } else {
        return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
      }
    });
  }, [filteredPosts, sortField, sortDirection]);

  const totalPages = Math.ceil(sortedPosts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPosts = sortedPosts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUpIcon size={16} />
    ) : (
      <ChevronDownIcon size={16} />
    );
  };

  const handleDelete = async (postId: number, postTitle: string) => {
    if (!confirm(`Tem certeza que deseja deletar o post "${postTitle}"?`)) {
      return;
    }

    setIsDeleting(postId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = await deletePost(postId);

      if (result.success) {
        setSuccessMessage("Post deletado com sucesso!");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setErrorMessage(result.message);
      }
    } catch {
      setErrorMessage("Erro ao deletar post");
    } finally {
      setIsDeleting(null);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(date));
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="grid gap-4">
      {successMessage && (
        <div className="flex items-center gap-2 rounded-md bg-green-50 p-4 text-green-700">
          <CircleCheckIcon className="h-5 w-5" />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-md bg-red-50 p-4 text-red-700">
          <CircleXIcon className="h-5 w-5" />
          <span className="text-sm font-medium">{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid gap-2">
          <h1 className="text-xl font-bold text-gray-700">Gerenciar Posts</h1>
          <p className="text-sm text-gray-600">
            Visualize e gerencie todos os posts do blog
          </p>
        </div>

        <Link
          href="/dashboard/posts/add"
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
        >
          <Plus size={16} />
          Adicionar Post
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-md border border-gray-200 bg-white p-6"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-md ${stat.color}`}
              >
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute top-3 left-3 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por título, autor ou categoria..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 pl-10 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div className="rounded-md border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  <button
                    onClick={() => handleSort("title")}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Título
                    <SortIcon field="title" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  <button
                    onClick={() => handleSort("author")}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Autor
                    <SortIcon field="author" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  <button
                    onClick={() => handleSort("categories")}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Categorias
                    <SortIcon field="categories" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  <button
                    onClick={() => handleSort("createdAt")}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Data
                    <SortIcon field="createdAt" />
                  </button>
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {paginatedPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="grid gap-1">
                      <p className="text-sm font-medium text-gray-900">
                        {truncateText(post.title, 40)}
                      </p>
                      {post.resume && (
                        <p className="text-xs text-gray-500">
                          {truncateText(post.resume, 60)}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900">
                        {post.author}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {post.categories.slice(0, 2).map((category) => (
                        <span
                          key={category.id}
                          className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800"
                        >
                          {category.name}
                        </span>
                      ))}
                      {post.categories.length > 2 && (
                        <span className="text-xs text-gray-400">
                          +{post.categories.length - 2}
                        </span>
                      )}
                      {post.categories.length === 0 && (
                        <span className="text-xs text-gray-400">
                          Sem categoria
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900">
                        {formatDate(post.createdAt)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="rounded-md bg-green-100 p-2 text-green-600 hover:bg-green-200 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                        title="Visualizar Post"
                      >
                        <Eye size={16} />
                      </Link>

                      <Link
                        href={`/dashboard/posts/add?slug=${post.slug}`}
                        className="rounded-md bg-blue-100 p-2 text-blue-600 hover:bg-blue-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                        title="Editar Post"
                      >
                        <Edit size={16} />
                      </Link>

                      <button
                        onClick={() => handleDelete(post.id, post.title)}
                        disabled={isDeleting === post.id}
                        className="rounded-md bg-red-100 p-2 text-red-600 hover:bg-red-200 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
                        title="Deletar Post"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedPosts.length === 0 && (
          <div className="py-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Nenhum post encontrado
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm
                ? "Tente ajustar sua busca"
                : "Comece criando um novo post"}
            </p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Mostrando {startIndex + 1} a{" "}
            {Math.min(startIndex + itemsPerPage, sortedPosts.length)} de{" "}
            {sortedPosts.length} posts
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              Anterior
            </button>

            <span className="text-sm text-gray-700">
              Página {currentPage} de {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              Próximo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
