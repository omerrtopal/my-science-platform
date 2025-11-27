import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Ruler, Activity, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-60px)]">
      
      {/* 1. HERO ALANI */}
      <section className="py-24 px-6 text-center bg-white border-b">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Bilimsel Hesaplama <span className="text-blue-600">Platformu</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Sağlığınız ve fiziğiniz için en doğru hesaplamaları bilimsel formüllerle yapın.
            BMI, Su İhtiyacı ve Kalori analizleri tek çatı altında.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {/* DÜZELTİLDİ: asChild kullanılarak Link butonun içine alındı */}
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg w-full sm:w-auto" asChild>
              <Link href="/hesaplayicilar/boy-kutle">
                Hemen Hesapla <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" className="h-12 px-8 text-lg w-full sm:w-auto" asChild>
              <Link href="/dashboard">
                Panelime Git
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. KARTLAR ALANI */}
      <section className="container mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Popüler Araçlarımız</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* BMI Kartı */}
          <Link href="/hesaplayicilar/boy-kutle" className="group">
            <Card className="h-full border-t-4 border-t-blue-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                    <Ruler className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl">Boy - Kütle İndeksi</CardTitle>
                <CardDescription>BMI değerinizi ve sağlık durumunuzu analiz edin.</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-600">
                Dünya Sağlık Örgütü verilerine göre ideal kilonuzda mısınız? Hemen öğrenin.
              </CardContent>
            </Card>
          </Link>

          {/* Su İhtiyacı Kartı */}
          <Link href="/hesaplayicilar/su-ihtiyaci" className="group">
            <Card className="h-full border-t-4 border-t-cyan-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-cyan-500 transition-colors">
                    <Droplets className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl">Su İhtiyacı</CardTitle>
                <CardDescription>Günlük su tüketim hedefinizi belirleyin.</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-600">
                Kilonuza ve aktivite seviyenize göre içmeniz gereken su miktarını hesaplayın.
              </CardContent>
            </Card>
          </Link>

          {/* Yakında Kartı */}
          <div className="opacity-60 cursor-not-allowed">
            <Card className="h-full border-t-4 border-t-orange-400 bg-slate-50 border-dashed">
              <CardHeader>
                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                    <Activity className="w-8 h-8 text-orange-500" />
                </div>
                <CardTitle className="text-xl">Kalori Analizi</CardTitle>
                <CardDescription>Çok Yakında Sizlerle</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-500">
                Yaptığınız spora göre yaktığınız kaloriyi detaylı hesaplayın.
              </CardContent>
            </Card>
          </div>

        </div>
      </section>
    </div>
  );
}