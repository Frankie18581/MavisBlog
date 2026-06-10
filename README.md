# MavisBlog

> A full-stack personal blog built with Next.js 16 + Prisma + PostgreSQL, featuring MDX-based content and dark mode.

## Features

- 📝 **MDX Blog Posts**: Write posts in Markdown with embedded React components
- 🗂️ **Category System**: tech / news / life with cover images
- 🔍 **Article API**: RESTful API routes for article CRUD
- 🎨 **Dark Mode**: next-themes integration
- 💾 **PostgreSQL + Prisma**: Type-safe database with Prisma ORM
- 🚀 **Vercel Ready**: Optimized for Vercel deployment

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Database** | PostgreSQL + Prisma 7 |
| **Content** | MDX + gray-matter |
| **Styling** | Tailwind CSS 4 |
| **Code Highlight** | highlight.js |
| **Theme** | next-themes (dark/light) |
| **Deploy** | Vercel |

## Project Structure

```
MavisBlog/
├── src/app/
│   ├── page.tsx              # Home page with category grid
│   ├── blog/[id]/page.tsx    # Individual article pages
│   ├── api/articles/         # Article CRUD API routes
│   └── about/page.tsx        # About page
├── prisma/
│   ├── schema.prisma         # Article model with tags
│   └── seed.ts               # Database seed script
└── public/                   # Static assets
```

## Getting Started

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

MIT
