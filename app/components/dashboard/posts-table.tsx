"use client";

import { deletePost } from "@/actions/delete-post";
import { DashboardPost } from "@/data-access/get-dashboard-posts";
import { Edit, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function PostsTable({
  posts: initialPosts,
}: {
  posts: DashboardPost[];
}) {
  const [posts, setPosts] = useState(initialPosts);
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este post?")) {
      const result = await deletePost(id);
      if (result.success) {
        setPosts(posts.filter((post) => post.id !== id));
        router.refresh();
      } else {
        alert(result.message);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 p-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Artigos Publicados
        </h2>
        <Link
          href="/dashboard/posts/add"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Plus size={16} />
          Novo Artigo
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Título
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Autor
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Categorias
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Data
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {post.title}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {post.author}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  <div className="flex flex-wrap gap-1">
                    {post.categories.map((cat) => (
                      <span
                        key={cat.id}
                        className="rounded bg-gray-100 px-2 py-0.5 text-xs"
                      >
                        {cat.name}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString("pt-AO")}
                </td>
                <td className="px-6 py-4 text-right text-sm">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/dashboard/posts/edit/${post.id}`}
                      className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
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

      {posts.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          Nenhum artigo encontrado.
        </div>
      )}
    </div>
  );
}
