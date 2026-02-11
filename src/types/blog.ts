/** 博客分类 */
export type CategorySlug = "tech" | "news" | "life";

export const CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: "tech", label: "技术博客" },
  { slug: "news", label: "资讯博客" },
  { slug: "life", label: "生活博客" },
];

/** 文章元数据 */
export interface Article {
  id: string;
  title: string;
  category: CategorySlug;
  coverImage: string;
  createdAt: string; // ISO date
  location: string;
  content: string; // Markdown
  tags?: string[];
}
