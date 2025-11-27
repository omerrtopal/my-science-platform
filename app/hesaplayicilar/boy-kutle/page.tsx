"use client"; // Bu bir Client Component (Kullanıcı etkileşimi var)

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateBMI } from "@/lib/calculations"; // Az önce yazdığımız fonksiyonu çağırıyoruz
import { Ruler, Weight, RefreshCcw } from "lucide-react";

export default function BmiPage() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; status: string; color: string } | null>(null);

  const handleCalculate = () => {
    if (!weight || !height) return;
    const res = calculateBMI(Number(weight), Number(height));
    setResult(res);
  };

  const handleReset = () => {
    setWeight("");
    setHeight("");
    setResult(null);
  };

  return (
    <div className="container mx-auto py-12 px-4 max-w-xl">
      <Card className="shadow-lg border-t-4 border-t-blue-600">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl font-bold text-slate-800">BMI Hesaplayıcı</CardTitle>
          <CardDescription>
            Dünya Sağlık Örgütü standartlarına göre vücut kitle indeksinizi (VKI) hesaplayın.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 pt-6">
          
          {/* GİRİŞ FORMU */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height" className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-blue-500" /> Boy (cm)
              </Label>
              <Input 
                id="height" 
                type="number" 
                placeholder="Örn: 180" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="text-lg"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="weight" className="flex items-center gap-2">
                <Weight className="w-4 h-4 text-blue-500" /> Kilo (kg)
              </Label>
              <Input 
                id="weight" 
                type="number" 
                placeholder="Örn: 75" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="text-lg"
              />
            </div>
          </div>

          {/* BUTONLAR */}
          <div className="flex gap-3">
            <Button 
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-lg py-6" 
              onClick={handleCalculate}
            >
              HESAPLA
            </Button>
            {result && (
              <Button variant="outline" className="py-6 px-4" onClick={handleReset}>
                <RefreshCcw className="w-5 h-5" />
              </Button>
            )}
          </div>

          {/* SONUÇ KARTI (Sadece hesaplama yapılınca görünür) */}
          {result && (
            <div className={`mt-6 p-6 rounded-xl border-2 text-center animate-in fade-in zoom-in duration-300 ${result.color}`}>
              <p className="text-sm font-semibold uppercase tracking-wider opacity-70 mb-1">Vücut Kitle İndeksiniz</p>
              <div className="text-6xl font-extrabold mb-2 tracking-tighter">
                {result.bmi}
              </div>
              <div className="inline-block px-4 py-1 rounded-full bg-white/50 font-bold text-lg border border-black/5">
                {result.status}
              </div>
            </div>
          )}

        </CardContent>
      </Card>

      {/* SEO / Bilgi Metni */}
      <article className="mt-12 prose prose-slate mx-auto text-slate-600">
        <h3 className="text-xl font-bold text-slate-800">BMI Nedir?</h3>
        <p>
          Vücut Kitle İndeksi (BMI), kilonuzun boyunuzun karesine bölünmesiyle elde edilen bir değerdir. 
          Bu değer, vücut ağırlığınızın boyunuza göre sağlıklı olup olmadığını değerlendirmek için kullanılır.
        </p>
      </article>
    </div>
  );
}