import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const publishedParam = url.searchParams.get("published");

  let where: any = {};
  if (publishedParam === "true") where.published = true;
  if (publishedParam === "false") where.published = false;

  const posts = await prisma.post.findMany({ where, orderBy: { id: "asc" } });
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, content } = body;

  const post = await prisma.post.create({
    data: {
      title,
      content,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
