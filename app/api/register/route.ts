import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = registerSchema.parse(body);

    // Email kontrolü
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "Bu email zaten kayıtlı." }, { status: 400 });
    }

    // Şifreleme ve Kayıt
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Kayıt Hatası:", error);
    return NextResponse.json({ error: "Kayıt işlemi başarısız." }, { status: 500 });
  }
}