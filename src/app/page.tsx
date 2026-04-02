"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/types/blog";

const categoryCovers: Record<string, string> = {
  tech: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  news: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  life: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
};

export default function Home() {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    async function fetchCounts() {
      const newCounts: Record<string, number> = {};
      for (const cat of CATEGORIES) {
        try {
          const res = await fetch(`/api/articles?category=${cat.slug}`);
          if (res.ok) {
            const data = await res.json();
            newCounts[cat.slug] = data.length;
          }
        } catch {
          newCounts[cat.slug] = 0;
        }
      }
      setCounts(newCounts);
    }
    fetchCounts();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="mb-16 text-center">
        <h1 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">欢迎来到我的博客</h1>
        <p className="mt-3 text-[var(--muted)]">技术、资讯与生活,记录与分享</p>
      </section>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const count = counts[cat.slug] ?? 0;
          const cover = categoryCovers[cat.slug];
          return (
            <Link
              key={cat.slug}
              href={`/blog?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm transition-all hover:border-[var(--accent)] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--muted-bg)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover}
                  alt={cat.label}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6">
                <h2 className="text-xl font-semibold text-white">{cat.label}</h2>
                <p className="mt-1 text-sm text-white/90">{count} 篇文章</p>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
