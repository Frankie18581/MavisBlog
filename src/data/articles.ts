import type { Article } from "@/types/blog";

export const articles: Article[] = [
  {
    id: "1",
    title: "Next.js 16 与 React 19 实践指南",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    createdAt: "2025-02-10T10:00:00Z",
    location: "北京",
    tags: ["Next.js", "React", "前端"],
    content: `# Next.js 16 与 React 19 实践指南

本文介绍如何在 Next.js 16 中充分利用 React 19 的新特性。

## 核心特性

- **服务端组件**：默认采用 RSC，减少客户端 JS
- **Server Actions**：在服务端安全处理表单与数据变更
- **流式渲染**：提升首屏与导航体验

## 示例代码

\`\`\`tsx
// app/page.tsx
export default function Page() {
  return <h1>Hello Next.js 16</h1>;
}
\`\`\`

## 小结

Next.js 16 与 React 19 的组合为全栈应用提供了更简洁的开发体验。`,
  },
  {
    id: "2",
    title: "TypeScript 5 类型体操入门",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    createdAt: "2025-02-09T14:30:00Z",
    location: "上海",
    tags: ["TypeScript", "类型系统"],
    content: `# TypeScript 5 类型体操入门

类型体操能让你用类型系统表达复杂约束，提升代码安全性。

## 常用工具类型

- \`Pick<T, K>\`：选取部分属性
- \`Omit<T, K>\`：排除部分属性
- \`Partial<T>\`：全部变为可选

## 条件类型示例

\`\`\`ts
type IsString<T> = T extends string ? true : false;
type A = IsString<"hello">; // true
\`\`\`

掌握这些技巧，能让你的类型定义更加精准。`,
  },
  {
    id: "3",
    title: "Tailwind CSS v4 新特性速览",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    createdAt: "2025-02-08T09:00:00Z",
    location: "杭州",
    tags: ["Tailwind", "CSS"],
    content: `# Tailwind CSS v4 新特性速览

Tailwind v4 带来了更快的构建速度与更灵活的配置方式。

## 主要变化

1. **新引擎**：基于 Oxide 的编译器，性能显著提升
2. **CSS 优先**：更多通过 CSS 变量与 \`@theme\` 配置
3. **与 PostCSS 深度集成**：\`@tailwindcss/postcss\` 简化配置

## 主题定制

\`\`\`css
@theme inline {
  --color-brand: #3b82f6;
  --font-sans: "Inter", sans-serif;
}
\`\`\`

推荐在新项目中直接使用 v4 以获得最佳体验。`,
  },
  {
    id: "4",
    title: "2025 年前端技术趋势展望",
    category: "news",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    createdAt: "2025-02-07T16:00:00Z",
    location: "深圳",
    tags: ["前端", "趋势"],
    content: `# 2025 年前端技术趋势展望

基于社区与招聘需求，对今年前端方向做简要展望。

## 关键词

- **RSC 与全栈框架**：Next.js、Remix 等继续普及
- **类型安全**：TypeScript 成为默认选择
- **AI 辅助开发**：Copilot、Cursor 等工具深度集成

## 建议

保持学习节奏，同时打好基础：HTML、CSS、JavaScript 与网络原理仍是根本。`,
  },
  {
    id: "5",
    title: "开源许可证选择指南",
    category: "news",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    createdAt: "2025-02-06T11:20:00Z",
    location: "广州",
    tags: ["开源", "法律"],
    content: `# 开源许可证选择指南

为项目选对许可证，能减少后续法律与协作纠纷。

## 常见许可证

| 许可证 | 商业使用 | 修改 | 分发 | 专利授权 |
|--------|----------|------|------|----------|
| MIT    | ✅       | ✅   | ✅   | ❌       |
| Apache | ✅       | ✅   | ✅   | ✅       |
| GPL    | ✅       | ✅   | ✅   | 传染     |

## 简单建议

- 个人或小团队项目：**MIT** 最省心
- 企业或需专利保护：考虑 **Apache 2.0**
- 强调衍生品也开源：**GPL** 系列`,
  },
  {
    id: "6",
    title: "周末咖啡馆编程小记",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    createdAt: "2025-02-05T15:00:00Z",
    location: "成都",
    tags: ["生活", "随笔"],
    content: `# 周末咖啡馆编程小记

找一个靠窗的位子，一杯拿铁，打开笔记本，写几行代码或一篇博客。

## 为什么喜欢在咖啡馆写代码

- **环境音**：适度的背景声反而有助于专注
- **仪式感**：离开家里的沙发，进入「工作状态」
- **偶遇**：有时能遇到同好，简单聊几句

## 推荐装备

轻量笔记本 + 机械键盘（静音轴） + 降噪耳机，足以应付大部分写作与编程场景。`,
  },
  {
    id: "7",
    title: "养成早起的 30 天实验",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=800&q=80",
    createdAt: "2025-02-04T08:00:00Z",
    location: "南京",
    tags: ["习惯", "自律"],
    content: `# 养成早起的 30 天实验

用一个月时间，把起床时间从 8 点提前到 6 点，记录变化。

## 第一周：痛苦期

闹钟响了关掉继续睡是常态。对策：把闹钟放到必须下床才能关掉的地方。

## 第二周：适应期

开始能在 6 点半左右自然醒，上午精力明显更好。

## 第三、四周：稳定期

早起后多出的一两个小时用来阅读或运动，整体节奏更可控。

**结论**：早起不必强求，找到适合自己的节奏更重要；若想尝试，建议循序渐进。`,
  },
  {
    id: "8",
    title: "我的读书笔记系统",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    createdAt: "2025-02-03T20:00:00Z",
    location: "武汉",
    tags: ["阅读", "笔记"],
    content: `# 我的读书笔记系统

分享一下目前用的读书与笔记流程，工具极简，重在坚持。

## 工具链

- **阅读**：实体书 + Kindle，偶尔微信读书
- **摘抄**：Notion 或 Obsidian，按书名建页面
- **输出**：重要书会写一篇博客或长文总结

## 笔记结构

\`\`\`
书名
├── 金句摘抄
├── 章节要点
└── 个人思考与行动项
\`\`\`

不追求完美，先记下来，日后回顾时再整理成文。`,
  },
];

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
