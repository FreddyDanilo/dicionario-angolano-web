import { getBlogLatestPostsByCategory } from "@/data-access/get-blog-latest-posts-by-category";
import { BlogLatestPostsByCategoryContent } from "./blog-latest-posts-by-category-content";

interface Props {
  latestPostsIds: number[];
}

export async function BlogLatestPostsByCategory({ latestPostsIds }: Props) {
  const { categoriesWithPosts } = await getBlogLatestPostsByCategory({
    excludedPostsIds: latestPostsIds,
  });

  return (
    <BlogLatestPostsByCategoryContent
      categoriesWithPosts={categoriesWithPosts}
    />
  );
}
