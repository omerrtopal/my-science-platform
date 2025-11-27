import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import AuthProvider from "@/components/providers/AuthProvider"; // 1. Bunu ekle

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScienceCalc - Bilimsel Hesaplama Platformu",
  description: "Profesyonel sağlık ve fizik hesaplamaları.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={cn(inter.className, "min-h-screen bg-slate-50 font-sans antialiased")}>
        {/* 2. AuthProvider ile her şeyi sarmala */}
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}