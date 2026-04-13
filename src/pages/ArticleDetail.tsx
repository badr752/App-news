import { useParams } from "react-router-dom";
import { mockArticles } from "@/src/data/mockNews";
import { Badge } from "@/src/components/ui/badge";
import { Calendar, User, Share2, Bookmark, MessageSquare } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Separator } from "@/src/components/ui/separator";
import { AdPlaceholder } from "@/src/components/news/AdPlaceholder";
import { RewardTimer } from "@/src/components/news/RewardTimer";

export function ArticleDetail() {
  const { slug } = useParams();
  const article = mockArticles.find(a => a.slug === slug) || mockArticles[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <RewardTimer />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <main className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <Badge className="bg-primary">{article.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-black leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><User className="h-4 w-4" /> {article.author}</span>
              <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {article.date}</span>
              <div className="flex items-center gap-2 mr-auto">
                <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Bookmark className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <AdPlaceholder className="w-full h-24" />

          <article className="prose prose-lg dark:prose-invert max-w-none leading-loose text-foreground/90">
            <p className="text-xl font-medium text-foreground mb-6">{article.excerpt}</p>
            <div className="space-y-6">
              <p>{article.content}</p>
              <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
              
              <AdPlaceholder format="rectangle" className="float-left ml-6 mb-4 hidden md:flex" />
              
              <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربى زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان لرؤية تصميم الموقع قبل أن يتم وضع المحتوى الأصلى له.</p>
              <p>لوريم إيبسوم هو نموذج افتراضي يوضع في التصاميم لتعرض على العميل ليتصور كيفية وضع النصوص في التصاميم سواء كانت تصاميم مطبوعة ... بروشور أو فلاير على سبيل المثال ... أو نماذج مواقع إنترنت.</p>
            </div>
          </article>

          <Separator className="my-12" />

          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <MessageSquare className="h-6 w-6" />
              التعليقات (0)
            </h3>
            <div className="bg-muted/30 p-8 rounded-xl text-center space-y-4 border">
              <p className="text-muted-foreground">لا توجد تعليقات بعد. كن أول من يعلق!</p>
              <Button variant="outline">إضافة تعليق</Button>
            </div>
          </div>
        </main>

        <aside className="lg:col-span-4 space-y-8">
          <div className="sticky top-24 space-y-8">
            <AdPlaceholder format="rectangle" className="mx-auto" />
            
            <div className="bg-muted/30 p-6 rounded-xl border">
              <h3 className="text-xl font-bold mb-4">أخبار ذات صلة</h3>
              <div className="space-y-4">
                {mockArticles.slice(0, 3).map((a) => (
                  <a key={a.id} href={`/article/${a.slug}`} className="flex gap-3 group">
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-md">
                      <img src={a.image} alt={a.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <h4 className="text-xs font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {a.title}
                    </h4>
                  </a>
                ))}
              </div>
            </div>

            <AdPlaceholder format="vertical" className="mx-auto hidden lg:flex" />
          </div>
        </aside>
      </div>
    </div>
  );
}
