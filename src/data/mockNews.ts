import { Article } from '../types';

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'تطورات التكنولوجيا في عام 2026: ما الذي ينتظرنا؟',
    excerpt: 'يشهد العالم طفرة تكنولوجية هائلة في مجالات الذكاء الاصطناعي والحوسبة الكمومية، مما سيغير وجه الحياة اليومية.',
    content: 'هنا تفاصيل الخبر الكاملة حول التطورات التكنولوجية...',
    category: 'تكنولوجيا',
    author: 'أحمد محمد',
    date: '2026-04-12',
    image: 'https://picsum.photos/seed/tech/800/450',
    slug: 'tech-trends-2026'
  },
  {
    id: '2',
    title: 'انتعاش ملحوظ في الأسواق العالمية اليوم',
    excerpt: 'سجلت البورصات العالمية ارتفاعاً ملحوظاً مدفوعاً بنتائج الشركات الإيجابية وتوقعات النمو الاقتصادي المستقر.',
    content: 'تفاصيل التقرير الاقتصادي اليومي...',
    category: 'اقتصاد',
    author: 'سارة علي',
    date: '2026-04-11',
    image: 'https://picsum.photos/seed/economy/800/450',
    slug: 'global-markets-recovery'
  },
  {
    id: '3',
    title: 'المنتخب الوطني يستعد للمباراة النهائية الحاسمة',
    excerpt: 'دخل المنتخب الوطني في معسكر مغلق استعداداً للمواجهة المرتقبة في نهائي البطولة القارية.',
    content: 'تغطية خاصة لاستعدادات المنتخب...',
    category: 'رياضة',
    author: 'خالد حسن',
    date: '2026-04-10',
    image: 'https://picsum.photos/seed/sports/800/450',
    slug: 'national-team-final'
  },
  {
    id: '4',
    title: 'افتتاح مهرجان الثقافة والفنون في دورته العاشرة',
    excerpt: 'انطلقت فعاليات المهرجان السنوي بمشاركة واسعة من فنانين ومبدعين من مختلف دول العالم.',
    content: 'تفاصيل فعاليات المهرجان الثقافي...',
    category: 'ثقافة',
    author: 'ليلى محمود',
    date: '2026-04-09',
    image: 'https://picsum.photos/seed/culture/800/450',
    slug: 'culture-festival-opening'
  }
];
