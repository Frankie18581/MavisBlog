export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/articles — 列表（支持 ?category=tech|news|life|all）
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const where =
    category && category !== "all" ? { category } : undefined;

  const articles = await prisma.article.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(articles);
}

// POST /api/articles — 创建文章
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, category, coverImage, location, content, tags, createdAt } =
      body;

    if (!title || !category || !content) {
      return NextResponse.json(
        { error: "title, category, content 为必填项" },
        { status: 400 }
      );
    }

    const createdAtDate = createdAt ? new Date(createdAt) : undefined;
    const validCreatedAt =
      createdAtDate && !Number.isNaN(createdAtDate.getTime())
        ? createdAtDate
        : undefined;

    const article = await prisma.article.create({
      data: {
        title,
        category,
        coverImage:
          coverImage ||
          "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
        location: location || "—",
        content,
        tags: tags ? JSON.stringify(tags) : null,
        createdAt: validCreatedAt,
      },
    });

    return NextResponse.json(article, { status: 201 });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("POST /api/articles error:", errorMessage);
    return NextResponse.json(
      { error: "创建失败", details: errorMessage },
      { status: 500 }
    );
  }
}
