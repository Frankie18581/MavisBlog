"use client";

import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { Components } from "react-markdown";

export function ArticleContent({ content }: { content: string }) {
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  const handleImageClick = useCallback((src: string) => {
    setZoomedSrc(src);
  }, []);

  const components: Components = {
    img: ({ src, alt }) =>
      src && typeof src === "string" ? (
        <button
          type="button"
          onClick={() => handleImageClick(src)}
          className="my-2 block w-full overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt ?? ""} className="max-w-full object-contain" />
        </button>
      ) : null,
  };

  return (
    <>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={components}>
        {content}
      </ReactMarkdown>
      {zoomedSrc && (
        <button
          type="button"
          onClick={() => setZoomedSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 focus:outline-none"
          aria-label="关闭放大"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={zoomedSrc}
            alt="放大预览"
            className="max-h-full max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </button>
      )}
    </>
  );
}
