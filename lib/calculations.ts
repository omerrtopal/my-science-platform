// lib/calculations.ts

// --- 1. BMI HESAPLAMA FONKSİYONU ---
export const calculateBMI = (weight: number, heightCm: number) => {
  if (heightCm <= 0 || weight <= 0) return null;

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  let status = '';
  let color = '';

  if (bmi < 18.5) {
    status = 'Zayıf';
    color = 'text-yellow-600 bg-yellow-50 border-yellow-200';
  } else if (bmi < 24.9) {
    status = 'Normal';
    color = 'text-green-600 bg-green-50 border-green-200';
  } else if (bmi < 29.9) {
    status = 'Fazla Kilolu';
    color = 'text-orange-600 bg-orange-50 border-orange-200';
  } else {
    status = 'Obez';
    color = 'text-red-600 bg-red-50 border-red-200';
  }

  return { 
    bmi: parseFloat(bmi.toFixed(1)), 
    status,
    color 
  };
};

// --- 2. SU İHTİYACI HESAPLAMA FONKSİYONU ---
export const calculateWaterIntake = (weight: number, activityLevel: 'low' | 'medium' | 'high') => {
  if (weight <= 0) return null;

  // Bazal ihtiyaç: Kilo başına 33ml
  let waterMl = weight * 33;

  // Aktiviteye göre ekleme (Terlemeyle kaybedilen su için)
  if (activityLevel === 'medium') waterMl += 350; // Orta hareketli
  if (activityLevel === 'high') waterMl += 700;   // Çok hareketli

  // Litreye çevir (Örn: 2500ml -> 2.50 Litre)
  const liters = (waterMl / 1000).toFixed(2);
  
  // Bardak hesabı (Ortalama 1 bardak = 200ml)
  const glasses = Math.ceil(waterMl / 200);

  return { liters, glasses };
};