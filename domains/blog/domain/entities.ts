/**
 * Domain types independent of the data source.
 *
 * They document the shape the Firestore documents are mapped to.
 */

export interface Category {
  id: number;
  name: string;
  slug: string;
  postCount: number;
  deletedAt: Date | null;
}

export interface Post {
  id: number;
  title: string;
  coverUrl: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  slug: string;
  authorName: string;
  resume: string;
  updatedContentAt: Date | null;
  deletedAt: Date | null;
  creatorId: string | null;
  categories: Category[];
}
