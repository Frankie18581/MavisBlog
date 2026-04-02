import type { Article } from "@/types/blog";

export const articles: Article[] = [];

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getArticlesByCategory(category: "tech" | "news" | "life" | "all"): Article[] {
  if (category === "all") return [...articles];
  return articles.filter((a) => a.category === category);
}

export function getCategoryCount(slug: "tech" | "news" | "life"): number {
  return articles.filter((a) => a.category === slug).length;
}
