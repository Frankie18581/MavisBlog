"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { CATEGORIES } from "@/types/blog";
import type { Article } from "@/types/blog";
import { ArticleContent } from "./ArticleContent";

export default function ArticlePage() {
  const params = useParams();
  const id = params?.id as string | undefined;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function fetchArticle() {
      try {
        const res = await fetch(`/api/articles/${id}`);
        if (res.ok) {
          const data = await res.json();
          setArticle(data);
        }
      } catch (err) {
        console.error("Failed to fetch article:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl px-4 py-12 text-center text-[var(--muted)]">加载中...</div>;
  }

  if (!article) notFound();

  const tags = article.tags ? JSON.parse(article.tags as unknown as string) : [];
  const categoryLabel = CATEGORIES.find((c) => c.slug === article.category)?.label ?? article.category;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/blog"
        className="mb-6 inline-block text-sm font-medium text-[var(--accent)] hover:underline"
      >
        ← 返回博客列表
      </Link>
      <header className="mb-8">
        <span className="inline-block rounded-full bg-[var(--muted-bg)] px-3 py-1 text-sm text-[var(--muted)]">
          {categoryLabel}
        </span>
        <h1 className="mt-3 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">{article.title}</h1>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          <time dateTime={article.createdAt}>
            {format(new Date(article.createdAt), "yyyy年M月d日", { locale: zhCN })}
          </time>
          <span>{article.location}</span>
          {tags.length ? (
            <span className="flex gap-2">
              {tags.map((tag: string) => (
                <span key={tag} className="rounded bg-[var(--muted-bg)] px-2 py-0.5 text-[var(--foreground)]">
                  {tag}
                </span>
              ))}
            </span>
          ) : null}
        </div>
      </header>
      <div className="markdown-body prose prose-neutral dark:prose-invert max-w-none">
        <ArticleContent content={article.content} />
      </div>
    </article>
  );
}
