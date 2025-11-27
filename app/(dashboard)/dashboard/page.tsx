import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Calendar, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  // 1. Oturumu kontrol et
  const session = await auth();
  if (!session?.user) {
    redirect("/login"); // Giriş yapmamışsa at
  }

  // 2. Veritabanından kullanıcının verilerini çek
  const records = await prisma.calculationRecord.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" }, // En yeniden eskiye
    take: 10, // Son 10 kayıt
  });

  const totalCalculations = await prisma.calculationRecord.count({
    where: { userId: session.user.id },
  });

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Merhaba, {session.user.name} 👋
        </h1>
      </div>

      {/* İSTATİSTİK KARTLARI */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Toplam Hesaplama</CardTitle>
            <Activity className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCalculations}</div>
            <p className="text-xs text-muted-foreground">Tüm zamanlar</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Son Aktivite</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {records[0] ? new Date(records[0].createdAt).toLocaleDateString("tr-TR") : "-"}
            </div>
            <p className="text-xs text-muted-foreground">Son işlem tarihi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Üyelik Tipi</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Ücretsiz</div>
            <p className="text-xs text-blue-600 cursor-pointer hover:underline">Premium'a Geç 🚀</p>
          </CardContent>
        </Card>
      </div>

      {/* GEÇMİŞ LİSTESİ */}
      <h2 className="text-xl font-bold mb-4 text-slate-800">Son Hesaplamalarım</h2>
      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {records.length > 0 ? (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 border-b">
              <tr>
                <th className="py-3 px-4">Tarih</th>
                <th className="py-3 px-4">Tür</th>
                <th className="py-3 px-4">Sonuç</th>
                <th className="py-3 px-4">Durum</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec: any) => {
                // JSON verisini güvenli şekilde al
                const resultData = rec.result as any; 
                return (
                  <tr key={rec.id} className="border-b last:border-0 hover:bg-slate-50/50 transition">
                    <td className="py-3 px-4 font-medium">
                      {new Date(rec.createdAt).toLocaleDateString("tr-TR")}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                        {rec.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-700">
                      {/* Türe göre farklı veri gösterimi */}
                      {rec.type === "BMI" ? resultData.bmi : resultData.liters + " Lt"}
                    </td>
                    <td className="py-3 px-4">
                      {rec.type === "BMI" ? (
                        <span className="text-xs bg-slate-100 px-2 py-1 rounded border">
                          {resultData.status}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="p-8 text-center text-slate-500">
            <p>Henüz hiç hesaplama yapmadınız.</p>
            <p className="text-sm mt-2">İlk hesaplamanızı yapmak için menüden bir araç seçin.</p>
          </div>
        )}
      </div>
    </div>
  );
}