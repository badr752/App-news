import * as React from "react";
import { Article } from "@/src/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Calendar, User } from "lucide-react";
import { motion } from "motion/react";

interface NewsCardProps {
  article: Article;
  horizontal?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, horizontal = false }) => {
  if (horizontal) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <a href={`/article/${article.slug}`} className="group">
          <Card className="overflow-hidden border-none shadow-none bg-transparent flex gap-4 items-start">
            <div className="relative h-24 w-32 sm:h-32 sm:w-48 shrink-0 overflow-hidden rounded-lg">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col gap-2 py-1">
              <Badge variant="secondary" className="w-fit text-[10px] px-2 py-0 h-5">
                {article.category}
              </Badge>
              <h3 className="text-sm sm:text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {article.title}
              </h3>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><User className="h-3 w-3" /> {article.author}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {article.date}</span>
              </div>
            </div>
          </Card>
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <a href={`/article/${article.slug}`} className="group">
        <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="relative aspect-video overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
              {article.category}
            </Badge>
          </div>
          <CardHeader className="p-4 pb-2">
            <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
              {article.title}
            </h3>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-sm text-muted-foreground line-clamp-2">
              {article.excerpt}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {article.author}</span>
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {article.date}</span>
          </CardFooter>
        </Card>
      </a>
    </motion.div>
  );
};
