"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { AdminUploadModal } from "./AdminUploadModal";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/blog", label: "博客" },
  { href: "/about", label: "About Me" },
];

export function Header() {
  const pathname = usePathname();
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const isBlogDetail = pathname.startsWith("/blog/") && pathname !== "/blog";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--header-border)] bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-lg font-semibold text-[var(--foreground)]">
            个人博客
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map(({ href, label }) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : href === "/blog"
                    ? pathname === "/blog" || isBlogDetail
                    : pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--muted-bg)] text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setAdminModalOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--foreground)] transition-colors hover:bg-[var(--muted-bg)]"
              aria-label="添加文章"
              title="添加文章"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <AdminUploadModal open={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
    </>
  );
}
