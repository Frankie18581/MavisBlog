"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { CATEGORIES } from "@/types/blog";
import type { Article, CategorySlug } from "@/types/blog";

const PAGE_SIZE = 6;

function BlogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryFromUrl = (searchParams.get("category") as CategorySlug | null) || "all";
  const [category, setCategory] = useState<CategorySlug | "all">(categoryFromUrl);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    async function fetchArticles() {
      setLoading(true);
      try {
        const params = category !== "all" ? `?category=${category}` : "";
        const res = await fetch(`/api/articles${params}`);
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
        }
      } catch (err) {
        console.error("Failed to fetch articles:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, [category]);

  const filtered = useMemo(() => {
    if (!search.trim()) return articles;
    const q = search.trim().toLowerCase();
    return articles.filter((a) => a.title.toLowerCase().includes(q));
  }, [articles, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const currentPage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="mb-8 text-2xl font-bold text-[var(--foreground)]">博客</h1>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          placeholder="按标题搜索..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="h-10 max-w-xs rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 text-[var(--foreground)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          aria-label="搜索文章标题"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setCategory("all"); setPage(1); router.replace("/blog"); }}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              category === "all"
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--foreground)] hover:bg-[var(--muted-bg)]"
            }`}
          >
            全部文章
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => { setCategory(c.slug); setPage(1); router.replace(`/blog?category=${c.slug}`); }}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                category === c.slug
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--foreground)] hover:bg-[var(--muted-bg)]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="py-12 text-center text-[var(--muted)]">加载中...</p>
      ) : (
        <>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((article) => {
              const tags = article.tags ? JSON.parse(article.tags as unknown as string) : [];
              return (
              <li key={article.id}>
                <Link
                  href={`/blog/${article.id}`}
                  className="block overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] transition-all hover:border-[var(--accent)] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--muted-bg)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.coverImage}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <time className="text-xs text-[var(--muted)]">
                      {format(new Date(article.createdAt), "yyyy年M月d日", { locale: zhCN })}
                    </time>
                    <p className="mt-1 text-xs text-[var(--muted)]">{article.location}</p>
                    <h2 className="mt-2 font-semibold text-[var(--foreground)] line-clamp-2">{article.title}</h2>
                  </div>
                </Link>
              </li>
              );
            })}
          </ul>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-[var(--muted)]">暂无文章</p>
          )}

          {totalPages > 1 && (
            <nav className="mt-10 flex justify-center gap-2" aria-label="分页">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm font-medium text-[var(--foreground)] disabled:opacity-50 hover:enabled:bg-[var(--muted-bg)]"
              >
                上一页
              </button>
              <span className="flex items-center px-4 text-sm text-[var(--muted)]">
                第 {currentPage} / {totalPages} 页
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm font-medium text-[var(--foreground)] disabled:opacity-50 hover:enabled:bg-[var(--muted-bg)]"
              >
                下一页
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-center text-[var(--muted)]">加载中...</div>}>
      <BlogContent />
    </Suspense>
  );
}
