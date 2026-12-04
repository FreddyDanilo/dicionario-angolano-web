import type { Post } from "@/domains/blog/domain/entities";

export function RecentActivity({ posts }: { posts: Post[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="border-b border-gray-100 bg-gray-50/30">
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
          {posts.length === 0 ? (
            <tr>
              <td colSpan={3}>
                <div className="p-8 text-center text-gray-500">
                  Nenhuma atividade recente.
                </div>
              </td>
            </tr>
          ) : (
            posts.slice(0, 5).map((post) => (
              <tr key={post.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {post.title}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {post.authorName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString("pt-AO")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
