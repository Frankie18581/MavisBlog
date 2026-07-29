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

```text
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

## Environment Variables

Create a `.env` file locally, or set the same variable in your deployment platform:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
```

See `.env.example` for the expected format.

## Getting Started

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If you do not want to seed demo articles, run this instead of `npm run db:setup`:

```bash
npm run db:generate
npm run db:push
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the local development server |
| `npm run build` | Generate Prisma Client and build the Next.js app |
| `npm run start` | Start the production server after building |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push the Prisma schema to PostgreSQL |
| `npm run db:seed` | Seed demo articles into the database |
| `npm run db:setup` | Generate Prisma Client, push schema, and seed data |

## Deploy to Vercel

1. Create a PostgreSQL database. Neon, Supabase, or Vercel Postgres all work.
2. Copy the database connection string.
3. Import this repository into Vercel.
4. Add `DATABASE_URL` in **Project Settings → Environment Variables**.
5. Keep the default Vercel commands:
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: Next.js default
6. Deploy the project.
7. Initialize the production database once:

```bash
npm install
DATABASE_URL="your-production-database-url" npm run db:setup
```

On Windows PowerShell, use:

```powershell
$env:DATABASE_URL="your-production-database-url"
npm run db:setup
```

> Note: `npm run build` only generates Prisma Client and builds the app. It does not mutate the production database. Run `npm run db:push` or `npm run db:setup` intentionally when preparing a new database.

## License

MIT
