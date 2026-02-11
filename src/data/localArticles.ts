"use client";

import type { Article } from "@/types/blog";
import { articles as staticArticles } from "./articles";

const STORAGE_KEY = "blog-local-articles";

function getStorage(): Article[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Article[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStorage(list: Article[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("Failed to save local articles", e);
  }
}

/** 仅返回 localStorage 中的文章（仅客户端） */
export function getLocalArticles(): Article[] {
  return getStorage();
}

/** 添加一篇本地文章 */
export function addLocalArticle(article: Article): void {
  const list = getStorage();
  if (list.some((a) => a.id === article.id)) return;
  list.unshift(article);
  setStorage(list);
  window.dispatchEvent(new CustomEvent("blog-local-articles-change"));
}

/** 合并后的全部文章（静态 + 本地），仅客户端有效 */
export function getMergedArticles(): Article[] {
  const local = getStorage();
  return [...staticArticles, ...local];
}

/** 按 ID 获取文章（先静态后本地） */
export function getMergedArticleById(id: string): Article | undefined {
  const staticOne = staticArticles.find((a) => a.id === id);
  if (staticOne) return staticOne;
  return getStorage().find((a) => a.id === id);
}

/** 合并后的分类文章数量 */
export function getMergedCategoryCount(slug: "tech" | "news" | "life"): number {
  return getMergedArticles().filter((a) => a.category === slug).length;
}

/** 按分类获取合并后的文章列表 */
export function getMergedArticlesByCategory(category: "tech" | "news" | "life" | "all"): Article[] {
  const all = getMergedArticles();
  if (category === "all") return [...all];
  return all.filter((a) => a.category === category);
}
