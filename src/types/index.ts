export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  slug: string;
}

export type Category = 'سياسة' | 'اقتصاد' | 'رياضة' | 'تكنولوجيا' | 'ثقافة' | 'منوعات';
