import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required for Prisma to connect to PostgreSQL.");
}
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const articles = [
  {
    title: "Next.js 16 与 React 19 实践指南",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    createdAt: new Date("2025-02-10T10:00:00Z"),
    location: "北京",
    tags: JSON.stringify(["Next.js", "React", "前端"]),
    content: `# Next.js 16 与 React 19 实践指南\n\n本文介绍如何在 Next.js 16 中充分利用 React 19 的新特性。\n\n## 核心特性\n\n- **服务端组件**：默认采用 RSC，减少客户端 JS\n- **Server Actions**：在服务端安全处理表单与数据变更\n- **流式渲染**：提升首屏与导航体验\n\n## 示例代码\n\n\`\`\`tsx\n// app/page.tsx\nexport default function Page() {\n  return <h1>Hello Next.js 16</h1>;\n}\n\`\`\`\n\n## 小结\n\nNext.js 16 与 React 19 的组合为全栈应用提供了更简洁的开发体验。`,
  },
  {
    title: "TypeScript 5 类型体操入门",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    createdAt: new Date("2025-02-09T14:30:00Z"),
    location: "上海",
    tags: JSON.stringify(["TypeScript", "类型系统"]),
    content: `# TypeScript 5 类型体操入门\n\n类型体操能让你用类型系统表达复杂约束，提升代码安全性。\n\n## 常用工具类型\n\n- \`Pick<T, K>\`：选取部分属性\n- \`Omit<T, K>\`：排除部分属性\n- \`Partial<T>\`：全部变为可选\n\n## 条件类型示例\n\n\`\`\`ts\ntype IsString<T> = T extends string ? true : false;\ntype A = IsString<"hello">; // true\n\`\`\`\n\n掌握这些技巧，能让你的类型定义更加精准。`,
  },
  {
    title: "Tailwind CSS v4 新特性速览",
    category: "tech",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    createdAt: new Date("2025-02-08T09:00:00Z"),
    location: "杭州",
    tags: JSON.stringify(["Tailwind", "CSS"]),
    content: `# Tailwind CSS v4 新特性速览\n\nTailwind v4 带来了更快的构建速度与更灵活的配置方式。\n\n## 主要变化\n\n1. **新引擎**：基于 Oxide 的编译器，性能显著提升\n2. **CSS 优先**：更多通过 CSS 变量与 \`@theme\` 配置\n3. **与 PostCSS 深度集成**：\`@tailwindcss/postcss\` 简化配置\n\n## 主题定制\n\n\`\`\`css\n@theme inline {\n  --color-brand: #3b82f6;\n  --font-sans: "Inter", sans-serif;\n}\n\`\`\`\n\n推荐在新项目中直接使用 v4 以获得最佳体验。`,
  },
  {
    title: "2025 年前端技术趋势展望",
    category: "news",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    createdAt: new Date("2025-02-07T16:00:00Z"),
    location: "深圳",
    tags: JSON.stringify(["前端", "趋势"]),
    content: `# 2025 年前端技术趋势展望\n\n基于社区与招聘需求，对今年前端方向做简要展望。\n\n## 关键词\n\n- **RSC 与全栈框架**：Next.js、Remix 等继续普及\n- **类型安全**：TypeScript 成为默认选择\n- **AI 辅助开发**：Copilot、Cursor 等工具深度集成\n\n## 建议\n\n保持学习节奏，同时打好基础：HTML、CSS、JavaScript 与网络原理仍是根本。`,
  },
  {
    title: "开源许可证选择指南",
    category: "news",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    createdAt: new Date("2025-02-06T11:20:00Z"),
    location: "广州",
    tags: JSON.stringify(["开源", "法律"]),
    content: `# 开源许可证选择指南\n\n为项目选对许可证，能减少后续法律与协作纠纷。\n\n## 常见许可证\n\n| 许可证 | 商业使用 | 修改 | 分发 | 专利授权 |\n|--------|----------|------|------|----------|\n| MIT    | ✅       | ✅   | ✅   | ❌       |\n| Apache | ✅       | ✅   | ✅   | ✅       |\n| GPL    | ✅       | ✅   | ✅   | 传染     |\n\n## 简单建议\n\n- 个人或小团队项目：**MIT** 最省心\n- 企业或需专利保护：考虑 **Apache 2.0**\n- 强调衍生品也开源：**GPL** 系列`,
  },
  {
    title: "周末咖啡馆编程小记",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    createdAt: new Date("2025-02-05T15:00:00Z"),
    location: "成都",
    tags: JSON.stringify(["生活", "随笔"]),
    content: `# 周末咖啡馆编程小记\n\n找一个靠窗的位子，一杯拿铁，打开笔记本，写几行代码或一篇博客。\n\n## 为什么喜欢在咖啡馆写代码\n\n- **环境音**：适度的背景声反而有助于专注\n- **仪式感**：离开家里的沙发，进入「工作状态」\n- **偶遇**：有时能遇到同好，简单聊几句\n\n## 推荐装备\n\n轻量笔记本 + 机械键盘（静音轴） + 降噪耳机，足以应付大部分写作与编程场景。`,
  },
  {
    title: "养成早起的 30 天实验",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=800&q=80",
    createdAt: new Date("2025-02-04T08:00:00Z"),
    location: "南京",
    tags: JSON.stringify(["习惯", "自律"]),
    content: `# 养成早起的 30 天实验\n\n用一个月时间，把起床时间从 8 点提前到 6 点，记录变化。\n\n## 第一周：痛苦期\n\n闹钟响了关掉继续睡是常态。对策：把闹钟放到必须下床才能关掉的地方。\n\n## 第二周：适应期\n\n开始能在 6 点半左右自然醒，上午精力明显更好。\n\n## 第三、四周：稳定期\n\n早起后多出的一两个小时用来阅读或运动，整体节奏更可控。\n\n**结论**：早起不必强求，找到适合自己的节奏更重要；若想尝试，建议循序渐进。`,
  },
  {
    title: "我的读书笔记系统",
    category: "life",
    coverImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    createdAt: new Date("2025-02-03T20:00:00Z"),
    location: "武汉",
    tags: JSON.stringify(["阅读", "笔记"]),
    content: `# 我的读书笔记系统\n\n分享一下目前用的读书与笔记流程，工具极简，重在坚持。\n\n## 工具链\n\n- **阅读**：实体书 + Kindle，偶尔微信读书\n- **摘抄**：Notion 或 Obsidian，按书名建页面\n- **输出**：重要书会写一篇博客或长文总结\n\n## 笔记结构\n\n\`\`\`\n书名\n├── 金句摘抄\n├── 章节要点\n└── 个人思考与行动项\n\`\`\`\n\n不追求完美，先记下来，日后回顾时再整理成文。`,
  },
];

async function main() {
  const count = await prisma.article.count();
  if (count > 0) {
    console.log(`Database already has ${count} articles, skipping seed.`);
    return;
  }

  for (const article of articles) {
    await prisma.article.create({ data: article });
  }
  console.log(`Seeded ${articles.length} articles.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
