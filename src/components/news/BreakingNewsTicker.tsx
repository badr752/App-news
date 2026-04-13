import { motion } from "motion/react";
import { Megaphone } from "lucide-react";

const breakingNews = [
  "عاجل: اكتشاف أثري جديد في مدينة الأقصر يعود للأسرة الثامنة عشرة",
  "أسعار الذهب تسجل تراجعاً طفيفاً في الأسواق العالمية صباح اليوم",
  "المنتخب المغربي يستعد لمواجهة ودية قوية الشهر القادم",
  "إطلاق تحديث جديد لنظام أندرويد يحسن من أداء البطارية بشكل كبير",
  "افتتاح أكبر محطة للطاقة الشمسية في المنطقة بقدرة إنتاجية هائلة",
];

export function BreakingNewsTicker() {
  return (
    <div className="bg-primary/10 border-b border-primary/20 py-1.5 overflow-hidden">
      <div className="container mx-auto px-4 flex items-center gap-4">
        <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-0.5 rounded-full text-[10px] font-bold shrink-0 z-10 shadow-sm">
          <Megaphone className="h-3 w-3" />
          <span>شريط الأخبار</span>
        </div>
        
        <div className="relative flex-grow overflow-hidden h-5">
          <motion.div
            animate={{ x: ["100%", "-100%"] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute whitespace-nowrap flex items-center gap-12"
          >
            {breakingNews.map((news, index) => (
              <span key={index} className="text-xs font-medium text-foreground/80 hover:text-primary cursor-pointer transition-colors">
                {news}
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {breakingNews.map((news, index) => (
              <span key={`dup-${index}`} className="text-xs font-medium text-foreground/80 hover:text-primary cursor-pointer transition-colors">
                {news}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
