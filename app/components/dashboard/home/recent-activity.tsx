import { Post } from "@prisma/client";

export function RecentActivity({ posts }: { posts: Post[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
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
              Data
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {posts.slice(0, 5).map((post) => (
            <tr key={post.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {post.title}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">{post.author}</td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString("pt-AO")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
