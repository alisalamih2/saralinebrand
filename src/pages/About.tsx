import { Award, Palette, Shield } from 'lucide-react';

const values = [
  { icon: Award, title: 'الجودة', desc: 'نختار بعناية كل قطعة لنضمن أعلى معايير الجودة' },
  { icon: Palette, title: 'التصميم', desc: 'تصاميم عصرية تجمع بين الأصالة والحداثة' },
  { icon: Shield, title: 'الثقة', desc: 'نضع ثقة عملائنا في مقدمة أولوياتنا' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      {/* Hero */}
      <div className="relative h-[400px] overflow-hidden">
        <img src="/assets/about-hero.jpg" alt="قصة سارالاين" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(23,23,23,0.5)] to-[rgba(23,23,23,0.3)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-display text-4xl md:text-5xl font-medium text-white" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
            قصة سارالاين
          </h1>
        </div>
      </div>

      <div className="container-saraline py-16">
        {/* Story */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="w-full lg:w-1/2">
            <img src="/assets/about-story-1.jpg" alt="من الإلهام إلى الواقع" className="rounded-xl w-full" />
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="font-display text-3xl font-medium text-[#171717]">من الإلهام إلى الواقع</h2>
            <p className="mt-5 text-lg text-[#9B938A] leading-relaxed">
              بدأت سارالاين برؤية واضحة: أن تكون الوجهة الأولى للمرأة العربية التي تبحث عن الفخامة والأناقة.
              منذ تأسيسنا، ونحن نؤمن بأن كل امرأة تستحق أن تشعر بالتميز.
            </p>
            <p className="mt-4 text-lg text-[#9B938A] leading-relaxed">
              نعمل مع أفضل المصممين ونختار بعناية كل قطعة في تشكيلتنا لنضمن أنها تعكس الجودة والأناقة
              التي تليق بعملائنا.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 mb-20">
          <div className="w-full lg:w-1/2">
            <img src="/assets/about-story-2.jpg" alt="شغفنا بالتفاصيل" className="rounded-xl w-full" />
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="font-display text-3xl font-medium text-[#171717]">شغفنا بالتفاصيل</h2>
            <p className="mt-5 text-lg text-[#9B938A] leading-relaxed">
              في سارالاين، نحن نرى الجمال في التفاصيل الصغيرة. كل خرزة، كل لمسة، كل قطعة مختارة
              بعناية فائقة تعكس التزامنا بالتميز.
            </p>
            <p className="mt-4 text-lg text-[#9B938A] leading-relaxed">
              هدفنا ليس مجرد بيع منتجات، بل خلق تجربة تسوق فاخرة تجعل كل امرأة تشعر بأنها مميزة.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="bg-[#E7D7C9] rounded-2xl p-10 md:p-16">
          <h2 className="font-display text-3xl font-medium text-[#171717] text-center mb-12">
            قيمنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-[rgba(198,167,123,0.15)] flex items-center justify-center">
                  <v.icon size={28} className="text-[#C6A77B]" />
                </div>
                <h3 className="font-semibold text-[#171717] mt-4 text-lg">{v.title}</h3>
                <p className="text-[#9B938A] mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
