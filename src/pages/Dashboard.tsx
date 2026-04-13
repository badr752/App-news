import { useWallet } from "@/src/context/WalletContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Wallet, TrendingUp, Award, History, ArrowUpRight, DollarSign, Phone, CreditCard } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Progress } from "@/src/components/ui/progress";
import { useState } from "react";

export function Dashboard() {
  const { balance, points } = useWallet();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const stats = [
    { title: "الرصيد الحالي", value: `$${balance}`, icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
    { title: "إجمالي النقاط", value: points, icon: Award, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "ترتيبك", value: "#1,245", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
  ];

  const withdrawalMethods = [
    { id: 'paypal', name: 'PayPal', icon: CreditCard, color: 'bg-blue-600', description: 'الحد الأدنى للسحب: $10' },
    { id: 'iam', name: 'اتصالات المغرب (IAM)', icon: Phone, color: 'bg-orange-600', description: 'تعبئة هاتف - ابتداءً من 5 دراهم' },
    { id: 'orange', name: 'أورنج (Orange)', icon: Phone, color: 'bg-orange-500', description: 'تعبئة هاتف - ابتداءً من 5 دراهم' },
    { id: 'inwi', name: 'إنوي (Inwi)', icon: Phone, color: 'bg-purple-600', description: 'تعبئة هاتف - ابتداءً من 5 دراهم' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2">محفظتي</h1>
          <p className="text-muted-foreground">تتبع أرباحك واسحب أموالك بسهولة.</p>
        </div>
        <Button size="lg" className="gap-2 rounded-full px-8">
          <Wallet className="h-4 w-4" />
          طلب سحب
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`${stat.bg} p-3 rounded-2xl`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-black">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>اختر وسيلة السحب</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {withdrawalMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-right ${
                      selectedMethod === method.id ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                    }`}
                  >
                    <div className={`${method.color} p-3 rounded-xl text-white`}>
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{method.name}</p>
                      <p className="text-[10px] text-muted-foreground">{method.description}</p>
                    </div>
                  </button>
                ))}
              </div>
              {selectedMethod && (
                <div className="mt-6 p-6 bg-muted/30 rounded-2xl border-2 border-dashed border-muted">
                  <p className="text-sm font-bold mb-4">أدخل تفاصيل السحب لـ {withdrawalMethods.find(m => m.id === selectedMethod)?.name}</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="text" 
                      placeholder={selectedMethod === 'paypal' ? "البريد الإلكتروني لـ PayPal" : "رقم الهاتف (06xxxxxxxx)"}
                      className="flex-grow p-3 rounded-xl border bg-background focus:ring-2 ring-primary/20 outline-none"
                    />
                    <Button className="rounded-xl px-8">تأكيد الطلب</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                آخر النشاطات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border">
                    <div className="flex items-center gap-4">
                      <div className="bg-background p-2 rounded-lg border">
                        <ArrowUpRight className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">مكافأة قراءة مقال</p>
                        <p className="text-[10px] text-muted-foreground">منذ {i * 5} دقائق</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">+$0.001</p>
                      <p className="text-[10px] text-muted-foreground">+10 نقطة</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp className="h-32 w-32" />
            </div>
            <CardContent className="p-8 space-y-6 relative z-10">
              <h3 className="text-xl font-bold">مستوى العضوية</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>المستوى البرونزي</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="bg-white/20 h-2" />
                <p className="text-[10px] opacity-80">تحتاج إلى 250 نقطة إضافية للوصول للمستوى الفضي.</p>
              </div>
              <Button variant="secondary" className="w-full font-bold">عرض المميزات</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">كيف تربح أكثر؟</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">اقرأ 10 مقالات يومياً للحصول على مكافأة مضاعفة.</p>
              </div>
              <div className="flex gap-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">شارك الأخبار مع أصدقائك لتربح عن كل زيارة من طرفك.</p>
              </div>
              <div className="flex gap-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">قم بالتعليق والتفاعل مع الأخبار لزيادة نقاطك.</p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
