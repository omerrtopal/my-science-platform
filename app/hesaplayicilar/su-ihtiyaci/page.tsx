"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateWaterIntake } from "@/lib/calculations";
import { Droplets, Weight, Activity, RefreshCcw } from "lucide-react";

export default function WaterPage() {
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState<"low" | "medium" | "high">("low");
  const [result, setResult] = useState<{ liters: string; glasses: number } | null>(null);

  const handleCalculate = () => {
    if (!weight) return;
    const res = calculateWaterIntake(Number(weight), activity);
    setResult(res);
  };

  const handleReset = () => {
    setWeight("");
    setActivity("low");
    setResult(null);
  };

  return (
    <div className="container mx-auto py-12 px-4 max-w-xl">
      <Card className="shadow-lg border-t-4 border-t-cyan-500">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl font-bold text-slate-800">Su İhtiyacı Hesaplayıcı</CardTitle>
          <CardDescription>
            Kilonuza ve günlük hareket seviyenize göre içmeniz gereken su miktarını öğrenin.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 pt-6">
          
          {/* FORM ALANI */}
          <div className="space-y-4">
            {/* Kilo Girişi */}
            <div className="space-y-2">
              <Label htmlFor="weight" className="flex items-center gap-2">
                <Weight className="w-4 h-4 text-cyan-600" /> Kilonuz (kg)
              </Label>
              <Input 
                id="weight" 
                type="number" 
                placeholder="Örn: 70" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="text-lg"
              />
            </div>

            {/* Aktivite Seçimi */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-600" /> Aktivite Seviyesi
              </Label>
              <Select value={activity} onValueChange={(val: any) => setActivity(val)}>
                <SelectTrigger className="text-lg">
                  <SelectValue placeholder="Seviye seçin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Düşük (Masa başı iş, az hareket)</SelectItem>
                  <SelectItem value="medium">Orta (Haftada 2-3 gün spor)</SelectItem>
                  <SelectItem value="high">Yüksek (Her gün spor, fiziksel iş)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* BUTONLAR */}
          <div className="flex gap-3">
            <Button 
              className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-lg py-6" 
              onClick={handleCalculate}
            >
              HESAPLA
            </Button>
            {result && (
              <Button variant="outline" className="py-6 px-4" onClick={handleReset}>
                <RefreshCcw className="w-5 h-5 text-slate-600" />
              </Button>
            )}
          </div>

          {/* SONUÇ ALANI */}
          {result && (
            <div className="mt-6 p-6 bg-cyan-50 rounded-xl border border-cyan-100 text-center animate-in fade-in zoom-in duration-300">
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-800 opacity-70 mb-2">Günlük Hedefiniz</p>
              
              <div className="flex items-end justify-center gap-2 mb-4">
                <span className="text-6xl font-extrabold text-cyan-600 tracking-tighter">{result.liters}</span>
                <span className="text-xl font-medium text-cyan-700 mb-2">Litre</span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-cyan-100">
                <Droplets className="w-5 h-5 text-cyan-500" fill="currentColor" />
                <span className="font-bold text-slate-700">Yaklaşık {result.glasses} Bardak Su</span>
              </div>
            </div>
          )}

        </CardContent>
      </Card>

      {/* SEO / Bilgi Metni */}
      <article className="mt-12 prose prose-slate mx-auto text-slate-600">
        <h3 className="text-xl font-bold text-slate-800">Neden Su İçmeliyiz?</h3>
        <p>
          Su, vücut fonksiyonlarının düzgün çalışması için hayati öneme sahiptir. Metabolizmayı hızlandırır, 
          cilt sağlığını korur ve toksinlerin atılmasına yardımcı olur. Hesaplanan değer kilonuz (kg * 33ml) 
          ve aktivite seviyenize göre bilimsel bir tahmindir.
        </p>
      </article>
    </div>
  );
}