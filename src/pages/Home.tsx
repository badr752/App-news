import { mockArticles } from "@/src/data/mockNews";
import { NewsHero } from "@/src/components/news/NewsHero";
import { NewsCard } from "@/src/components/news/NewsCard";
import { AdPlaceholder } from "@/src/components/news/AdPlaceholder";
import { Separator } from "@/src/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export function Home() {
  const featuredArticle = mockArticles[0];
  const latestArticles = mockArticles.slice(1);
  const trendingArticles = [...mockArticles].reverse();

  return (
    <div className="space-y-12">
      {/* Top Ad */}
      <div className="container mx-auto px-4 pt-4">
        <AdPlaceholder className="mx-auto" />
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4">
        <NewsHero article={featuredArticle} />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black border-r-4 border-primary pr-3">آخر الأخبار</h2>
                <a href="/category/all" className="text-sm font-bold text-primary hover:underline">عرض الكل</a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            <AdPlaceholder className="w-full h-32" />

            <div>
              <h2 className="text-2xl font-black border-r-4 border-primary pr-3 mb-6">أخبار مختارة</h2>
              <div className="space-y-4">
                {mockArticles.map((article) => (
                  <NewsCard key={article.id} article={article} horizontal />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-muted/30 p-6 rounded-xl border">
              <h3 className="text-xl font-bold mb-4">الأكثر قراءة</h3>
              <div className="space-y-4">
                {trendingArticles.map((article, index) => (
                  <a key={article.id} href={`/article/${article.slug}`} className="flex gap-4 group">
                    <span className="text-3xl font-black text-muted-foreground/30 group-hover:text-primary transition-colors">
                      {index + 1}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h4>
                      <span className="text-[10px] text-muted-foreground">{article.date}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <AdPlaceholder format="rectangle" className="mx-auto" />

            <div className="sticky top-24 space-y-8">
              <div className="bg-primary text-primary-foreground p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">اشترك في النشرة</h3>
                <p className="text-sm opacity-80 mb-4">كن أول من يعلم بأهم الأخبار العاجلة.</p>
                <div className="space-y-2">
                  <input 
                    type="email" 
                    placeholder="بريدك الإلكتروني" 
                    className="w-full bg-white/10 border-white/20 rounded-md px-3 py-2 text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-white"
                  />
                  <button className="w-full bg-white text-primary font-bold py-2 rounded-md text-sm hover:bg-white/90 transition-colors">
                    اشترك الآن
                  </button>
                </div>
              </div>
              
              <AdPlaceholder format="vertical" className="mx-auto hidden lg:flex" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
