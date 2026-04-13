import { Article } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { motion } from "motion/react";

interface NewsHeroProps {
  article: Article;
}

export function NewsHero({ article }: NewsHeroProps) {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-2xl group">
      <img
        src={article.image}
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      <div className="absolute bottom-0 right-0 left-0 p-6 md:p-12 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-4"
        >
          <Badge className="bg-primary text-primary-foreground hover:bg-primary/90">
            خبر مميز
          </Badge>
          <h1 className="text-3xl md:text-5xl font-black leading-tight">
            {article.title}
          </h1>
          <p className="text-lg text-gray-200 line-clamp-2 max-w-2xl">
            {article.excerpt}
          </p>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 pt-2">
            <span className="flex items-center gap-2"><User className="h-4 w-4" /> {article.author}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {article.date}</span>
            <span className="flex items-center gap-2 font-bold text-primary">{article.category}</span>
          </div>

          <div className="pt-4">
            <Button asChild size="lg" className="rounded-full gap-2">
              <a href={`/article/${article.slug}`}>
                اقرأ المزيد
                <ArrowLeft className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
