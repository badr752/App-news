import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Card, CardContent } from "@/src/components/ui/card";

export function Contact() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black mb-4">اتصل بنا</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          نحن هنا للاستماع إليكم. إذا كان لديكم أي استفسار، اقتراح، أو بلاغ عن خبر، فلا تترددوا في التواصل معنا.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-none shadow-sm">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">الاسم الكامل</label>
                    <Input placeholder="أدخل اسمك هنا" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">البريد الإلكتروني</label>
                    <Input type="email" placeholder="example@mail.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">الموضوع</label>
                  <Input placeholder="عنوان الرسالة" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">الرسالة</label>
                  <textarea 
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>
                <Button className="w-full md:w-auto px-12 gap-2">
                  <Send className="h-4 w-4" />
                  إرسال الرسالة
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-xl font-bold">معلومات التواصل</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 mt-1" />
                  <div>
                    <p className="font-bold">البريد الإلكتروني</p>
                    <p className="text-sm opacity-80">info@news-today.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 mt-1" />
                  <div>
                    <p className="font-bold">الهاتف</p>
                    <p className="text-sm opacity-80">+123 456 7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 mt-1" />
                  <div>
                    <p className="font-bold">العنوان</p>
                    <p className="text-sm opacity-80">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="bg-muted p-6 rounded-xl border-2 border-dashed border-muted-foreground/20 flex items-center justify-center h-48">
            <span className="text-muted-foreground text-sm italic">خريطة الموقع (قريباً)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
