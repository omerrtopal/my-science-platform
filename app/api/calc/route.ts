import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Auth dosyan
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Giriş yapmalısınız" }, { status: 401 });
    }

    const body = await req.json();
    const { type, result } = body;

    await prisma.calculationRecord.create({
      data: {
        userId: session.user.id,
        type,
        result,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Kayıt hatası" }, { status: 500 });
  }
}