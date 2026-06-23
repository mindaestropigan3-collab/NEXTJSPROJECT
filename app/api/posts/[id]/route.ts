import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function DELETE(request: Request, context: any) {
  let params = context?.params;
  if (params && typeof params.then === "function") {
    params = await params;
  }
  const id = params?.id as string | undefined;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  try {
    await prisma.post.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
