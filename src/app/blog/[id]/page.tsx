import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { getArticleById } from "@/data/articles";
import { CATEGORIES } from "@/types/blog";
import { ArticleContent } from "./ArticleContent";

export async function generateStaticParams() {
  const { articles } = await import("@/data/articles");
  return articles.map((a) => ({ id: a.id }));
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();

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
          {article.tags?.length ? (
            <span className="flex gap-2">
              {article.tags.map((tag) => (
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
