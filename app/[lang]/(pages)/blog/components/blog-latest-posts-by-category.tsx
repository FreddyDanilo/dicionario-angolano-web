import { getBlogLatestPostsByCategory } from "@/domains/blog/data-access/post.queries";
import { BlogLatestPostsByCategoryContent } from "./blog-latest-posts-by-category-content";
import { RandomWordServer } from "@/domains/dictionary/presentation/random-word-server";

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
      randomWordSlot={<RandomWordServer />}
    />
  );
}
