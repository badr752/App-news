import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";
import { Separator } from "@/src/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">أخبار اليوم</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              منصتكم الإخبارية الأولى لتغطية شاملة وموثوقة لأهم الأحداث المحلية والعالمية على مدار الساعة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">أقسام الموقع</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/category/politics" className="hover:text-primary transition-colors">سياسة</a></li>
              <li><a href="/category/economy" className="hover:text-primary transition-colors">اقتصاد</a></li>
              <li><a href="/category/sports" className="hover:text-primary transition-colors">رياضة</a></li>
              <li><a href="/category/tech" className="hover:text-primary transition-colors">تكنولوجيا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">روابط تهمك</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-primary transition-colors">من نحن</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">اتصل بنا</a></li>
              <li><a href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</a></li>
              <li><a href="/terms" className="hover:text-primary transition-colors">شروط الاستخدام</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">النشرة البريدية</h4>
            <p className="text-sm text-muted-foreground mb-4">اشترك لتصلك آخر الأخبار فور حدوثها.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 أخبار اليوم. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:underline">سياسة الخصوصية</a>
            <a href="/terms" className="hover:underline">شروط الخدمة</a>
            <a href="/sitemap" className="hover:underline">خريطة الموقع</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
