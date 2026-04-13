export function About() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-black mb-8">من نحن</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-muted-foreground leading-loose">
        <p className="text-xl text-foreground font-medium">"أخبار اليوم" هو مصدركم الموثوق للأخبار والتحليلات العميقة.</p>
        
        <p>تأسس موقع أخبار اليوم ليكون نافذة حقيقية على العالم، نقدم من خلالها تغطية شاملة وموضوعية للأحداث السياسية، الاقتصادية، الرياضية، والتكنولوجية. نحن نؤمن بقوة المعلومة ودورها في تشكيل الوعي المجتمعي.</p>

        <h2 className="text-2xl font-bold text-foreground">رؤيتنا</h2>
        <p>نسعى لأن نكون المنصة الإخبارية الرائدة في العالم العربي، من خلال تقديم محتوى عالي الجودة يلتزم بأعلى معايير المهنية والنزاهة الصحفية.</p>

        <h2 className="text-2xl font-bold text-foreground">قيمنا</h2>
        <ul className="list-disc pr-6 space-y-2">
          <li><strong>المصداقية:</strong> نتحرى الدقة في كل ما ننشره.</li>
          <li><strong>الموضوعية:</strong> ننقل الخبر كما هو دون انحياز.</li>
          <li><strong>الابتكار:</strong> نستخدم أحدث التقنيات لتقديم تجربة مستخدم فريدة.</li>
          <li><strong>التفاعل:</strong> نفتح آفاق الحوار مع جمهورنا ونستمع لآرائهم.</li>
        </ul>

        <p>فريقنا يضم نخبة من الصحفيين والمحررين المتخصصين الذين يعملون على مدار الساعة لضمان وصول الخبر إليكم في أسرع وقت ممكن.</p>
      </div>
    </div>
  );
}
