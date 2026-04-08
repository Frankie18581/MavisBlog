"use client";

import { useState, useCallback } from "react";
import type { CategorySlug } from "@/types/blog";

const ADMIN_PASSWORD = "tong.2006blog";

type Step = "password" | "upload";

interface AdminUploadModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

function parseTitleFromMarkdown(content: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "未命名文章";
}

export function AdminUploadModal({ open, onClose, onSuccess }: AdminUploadModalProps) {
  const [step, setStep] = useState<Step>("password");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CategorySlug>("tech");
  const [createdAt, setCreatedAt] = useState(() => new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    if (password === ADMIN_PASSWORD) {
      setStep("upload");
      setPassword("");
    } else {
      setPasswordError("密码错误");
    }
  };

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.name.endsWith(".md")) {
      setSubmitError("请选择 .md 文件");
      return;
    }
    setFile(f);
    setSubmitError("");
    const reader = new FileReader();
    reader.onload = () => {
      const text = (reader.result as string) ?? "";
      setFileContent(text);
      if (!title.trim()) setTitle(parseTitleFromMarkdown(text));
    };
    reader.readAsText(f, "UTF-8");
  }, [title]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!fileContent.trim()) {
      setSubmitError("请先选择并加载 .md 文件");
      return;
    }
    const finalTitle = title.trim() || parseTitleFromMarkdown(fileContent);
    setSubmitting(true);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: finalTitle,
          category,
          coverImage: coverImage.trim() || undefined,
          location: location.trim() || undefined,
          content: fileContent,
          createdAt: new Date(createdAt).toISOString(),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "上传失败");
      }
      const article = await res.json();
      onSuccess?.();
      handleClose();
      if (typeof window !== "undefined") window.location.href = `/blog/${article.id}`;
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "提交失败");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = useCallback(() => {
    onClose();
    setStep("password");
    setPassword("");
    setPasswordError("");
    setFile(null);
    setFileContent("");
    setTitle("");
    setCategory("tech");
    setCreatedAt(new Date().toISOString().slice(0, 10));
    setLocation("");
    setCoverImage("");
    setSubmitError("");
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
      <div className="absolute inset-0 bg-black/60" onClick={handleClose} aria-hidden />
      <div className="relative w-full max-w-lg max-h-[calc(100vh-4rem)] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-xl">
        <div className="flex items-center justify-between border-b border-[var(--card-border)] px-6 py-4">
          <h2 id="admin-modal-title" className="text-lg font-semibold text-[var(--foreground)]">
            {step === "password" ? "管理员验证" : "添加文章"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1 text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]"
            aria-label="关闭"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="px-6 py-4" overflow-y-auto>
          {step === "password" ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">密码</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                  placeholder="请输入管理员密码"
                  autoFocus
                />
              </label>
              {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={handleClose} className="rounded-lg border border-[var(--card-border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted-bg)]">
                  取消
                </button>
                <button type="submit" className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]">
                  验证
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">选择 .md 文件 <span className="text-[var(--muted)]">(必填)</span></span>
                <input
                  type="file"
                  accept=".md"
                  onChange={handleFileChange}
                  className="mt-1 block w-full text-sm text-[var(--foreground)] file:mr-2 file:rounded-lg file:border-0 file:bg-[var(--muted-bg)] file:px-3 file:py-2 file:text-sm"
                />
                {file && <p className="mt-1 text-xs text-[var(--muted)]">已选: {file.name}</p>}
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">标题</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                  placeholder="可从 .md 第一行标题自动填充"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">分类</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategorySlug)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                >
                  <option value="tech">技术博客</option>
                  <option value="news">资讯博客</option>
                  <option value="life">生活博客</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">撰写日期</span>
                <input
                  type="date"
                  value={createdAt}
                  onChange={(e) => setCreatedAt(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">撰写地点</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                  placeholder="如：北京"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[var(--foreground)]">封面图 URL <span className="text-[var(--muted)]">(可选)</span></span>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
                  placeholder="留空使用默认封面"
                />
              </label>
              {submitError && <p className="text-sm text-red-500">{submitError}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setStep("password")} className="rounded-lg border border-[var(--card-border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted-bg)]">
                  返回
                </button>
                <button type="submit" disabled={submitting} className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-50">
                  {submitting ? "提交中…" : "提交并发布"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
