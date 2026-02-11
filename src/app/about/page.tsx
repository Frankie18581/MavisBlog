import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于我",
  description: "个人简介与联系方式",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-10 text-3xl font-bold text-[var(--foreground)]">About Me</h1>

      <div className="flex flex-col gap-10 sm:flex-row sm:gap-12">
        <div className="shrink-0">
          <div className="h-40 w-40 overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--muted-bg)] sm:h-48 sm:w-48">
            {/* 占位头像，可替换为真实照片 */}
            <div className="flex h-full w-full items-center justify-center text-4xl text-[var(--muted)]">👤</div>
          </div>
        </div>
        <div className="min-w-0 flex-1 space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">个人简介</h2>
            <p className="mt-2 leading-relaxed text-[var(--foreground)]">
              你好，欢迎来到我的博客。这里主要记录技术学习、行业资讯与生活随笔，希望能与同好交流、一起进步。
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">技能与兴趣</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {["前端开发", "React / Next.js", "TypeScript", "写作", "阅读"].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--foreground)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">联系方式</h2>
            <ul className="mt-2 space-y-1 text-[var(--foreground)]">
              <li>邮箱：hello@example.com</li>
              <li>所在地：中国</li>
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">社交链接</h2>
            <div className="mt-2 flex gap-4">
              <a
                href="#"
                className="text-[var(--accent)] hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="#"
                className="text-[var(--accent)] hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                微博
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
