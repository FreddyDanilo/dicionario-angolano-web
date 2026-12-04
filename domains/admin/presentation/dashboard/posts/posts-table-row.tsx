"use client";

import { deletePost } from "@/domains/blog/actions/post.actions";
import { DashboardPost } from "@/domains/admin/data-access/dashboard.queries";
import { Edit, Trash2 } from "lucide-react";
import { Link } from "@/shared/ui/link";
import { useRouter } from "next/navigation";

interface PostsTableRowProps {
  post: DashboardPost;
}

export function PostsTableRow({ post }: PostsTableRowProps) {
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este post?")) {
      const result = await deletePost(id);
      if (result.success) {
        router.refresh();
      } else {
        alert(result.message);
      }
    }
  };

  return (
    <tr className="group transition-colors hover:bg-gray-50">
      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
        {post.title}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{post.authorName}</td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
        <div className="flex flex-wrap gap-1">
          {post.categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700"
            >
              {cat.name}
            </span>
          ))}
        </div>
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
        {new Date(post.createdAt).toLocaleDateString("pt-AO")}
      </td>
      <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right text-sm transition-colors group-hover:bg-gray-50">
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
  );
}
