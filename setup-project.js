const fs = require('fs');
const path = require('path');

// Renkli konsol çıktıları için
const colors = {
  green: '\x1b[32m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

console.log(`${colors.blue}🚀 Bilimsel Hesaplayıcı Platformu Kurulumu Başlıyor...${colors.reset}\n`);

// 1. OLUŞTURULACAK KLASÖRLER
const directories = [
  'app/(auth)/login',
  'app/(dashboard)/dashboard',
  'app/admin',
  'app/api/auth/[...nextauth]',
  'app/api/calc',
  'app/api/stripe/webhook',
  'app/hesaplayicilar/boy-kutle',
  'app/hesaplayicilar/su-ihtiyaci',
  'components/ui',
  'components/layout',
  'components/calculators',
  'lib',
  'prisma',
  'types'
];

// 2. OLUŞTURULACAK DOSYALAR VE İÇERİKLERİ
const files = {
  // PRISMA SCHEMA
  'prisma/schema.prisma': `
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  USER
  ADMIN
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  role          Role      @default(USER)
  isPremium     Boolean   @default(false)
  createdAt     DateTime  @default(now())
  calculations  CalculationRecord[]
}

model CalculationRecord {
  id        String   @id @default(cuid())
  type      String
  inputData Json
  result    Json
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}
`,

  // LIB: PRISMA
  'lib/prisma.ts': `
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
`,

  // LIB: CALCULATIONS
  'lib/calculations.ts': `
export const calculateBMI = (weight: number, heightCm: number) => {
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  let status = '';
  if (bmi < 18.5) status = 'Zayıf';
  else if (bmi < 24.9) status = 'Normal';
  else if (bmi < 29.9) status = 'Fazla Kilolu';
  else status = 'Obez';
  return { bmi: parseFloat(bmi.toFixed(2)), status };
};
`,

  // LIB: UTILS (CN)
  'lib/utils.ts': `
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`,

  // APP: API AUTH
  'app/api/auth/[...nextauth]/route.ts': `
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
});

export { handler as GET, handler as POST };
`,

  // APP: LAYOUT COMPONENT
  'components/layout/Navbar.tsx': `
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="border-b py-4 px-6 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">ScienceCalc</Link>
      <div className="flex gap-4">
        <Link href="/hesaplayicilar/boy-kutle">BMI</Link>
        <Link href="/dashboard">Panel</Link>
      </div>
    </nav>
  );
}
`,
  
  // APP: BMI PAGE
  'app/hesaplayicilar/boy-kutle/page.tsx': `
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "BMI Hesaplama",
  description: "Vücut Kitle İndeksi Hesaplayıcı",
};

export default function BmiPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">BMI Hesaplayıcı</h1>
      <p>Form bileşeni buraya gelecek (Client Component).</p>
    </div>
  );
}
`
};

// SCRIPT ÇALIŞTIRMA MANTIĞI
async function setup() {
  // 1. Klasörleri Oluştur
  console.log('📂 Klasörler oluşturuluyor...');
  directories.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });

  // 2. Dosyaları Yaz
  console.log('📝 Dosyalar yazılıyor...');
  Object.entries(files).forEach(([filePath, content]) => {
    const fullPath = path.join(process.cwd(), filePath);
    fs.writeFileSync(fullPath, content.trim());
  });

  console.log(`\n${colors.green}✅ PROJE İSKELETİ BAŞARIYLA OLUŞTURULDU!${colors.reset}\n`);
  
  console.log('👇 SIRADAKİ ADIMLAR (Bunları Terminale Kopyala):');
  console.log('--------------------------------------------------');
  console.log('1. Gerekli paketleri yükle:');
  console.log('npm install next-auth@beta @prisma/client stripe lucide-react clsx tailwind-merge react-hook-form zod @hookform/resolvers');
  console.log('npm install -D prisma');
  
  console.log('\n2. ShadCN UI Kurulumunu Başlat (Default ayarları seç):');
  console.log('npx shadcn-ui@latest init');
  
  console.log('\n3. UI Bileşenlerini Ekle:');
  console.log('npx shadcn-ui@latest add button input card label select avatar toast');
  
  console.log('\n4. Veritabanını Oluştur:');
  console.log('npx prisma generate');
  console.log('--------------------------------------------------');
}

setup();