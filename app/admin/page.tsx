import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CreditCard, Activity } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* SOL SIDEBAR (Basit) */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <a href="#" className="block py-2 px-4 bg-slate-800 rounded">Genel Bakış</a>
          <a href="#" className="block py-2 px-4 hover:bg-slate-800 rounded">Kullanıcılar</a>
          <a href="#" className="block py-2 px-4 hover:bg-slate-800 rounded">Ödemeler</a>
          <a href="#" className="block py-2 px-4 hover:bg-slate-800 rounded">Ayarlar</a>
        </nav>
      </aside>

      {/* ANA İÇERİK */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Sistem Özeti</h1>

        <div className="grid gap-6 md:grid-cols-3">
          {/* İstatistik 1 */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Kullanıcı</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">%20 artış (bu ay)</p>
            </CardContent>
          </Card>

          {/* İstatistik 2 */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aylık Gelir</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₺14,500</div>
              <p className="text-xs text-muted-foreground">Premium üyeliklerden</p>
            </CardContent>
          </Card>

          {/* İstatistik 3 */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Hesaplama Sayısı</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8,902</div>
              <p className="text-xs text-muted-foreground">En çok: BMI</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-lg font-bold mb-4">Son Kayıt Olanlar</h3>
          <p className="text-slate-500">Veritabanı bağlandığında buraya gerçek liste gelecek.</p>
        </div>
      </main>
    </div>
  );
}