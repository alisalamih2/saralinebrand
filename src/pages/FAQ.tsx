import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const faqCategories = ['الطلبات', 'الشحن', 'الإرجاع', 'المنتجات', 'الحساب'];

const faqs: Record<string, { q: string; a: string }[]> = {
  'الطلبات': [
    { q: 'كيف أطلب منتج؟', a: 'اختي المنتج الذي يناسبكِ وانقري على "أضف للسلة" ثم أكملي عملية الشراء من سلة التسوق.' },
    { q: 'ما هي طرق الدفع المتاحة؟', a: 'نحن نقدم خدمة الدفع عند الاستلام (COD) فقط حالياً.' },
    { q: 'هل يمكنني تغيير عنوان التوصيل بعد تأكيد الطلب؟', a: 'نعم، يمكنكِ التواصل معنا خلال 24 ساعة من تأكيد الطلب لتغيير العنوان.' },
  ],
  'الشحن': [
    { q: 'كم يستغرق التوصيل؟', a: 'يتم التوصيل خلال 2-5 أيام عمل حسب المنطقة. الضفة الغربية 2-3 أيام، القدس 2-3 أيام، الداخل 3-5 أيام.' },
    { q: 'هل الشحن مجاني؟', a: 'الشحن مجاني للطلبات التي تزيد عن 200₪. باقي الطلبات: الضفة 20₪، القدس 30₪، الداخل 70₪.' },
    { q: 'كيف أتتبع طلبي؟', a: 'يمكنكِ تتبع طلبكِ من خلال صفحة "طلباتي" في حسابكِ.' },
  ],
  'الإرجاع': [
    { q: 'هل يمكنني إرجاع المنتج؟', a: 'نعم، يمكنكِ إرجاع المنتج خلال 14 يوم من استلام الطلب شريطة أن يكون في حالته الأصلية.' },
    { q: 'ما هي شروط الإرجاع؟', a: 'يجب أن يكون المنتج غير مستخدم وفي التغليف الأصلي مع فاتورة الشراء.' },
  ],
  'المنتجات': [
    { q: 'هل المنتجات أصلية؟', a: 'نعم، جميع منتجاتنا أصلية ومن مصادر موثوقة. نضمن جودة كل قطعة.' },
    { q: 'كيف أعرف مقاسي؟', a: 'نوفر دليل المقاسات في صفحة كل منتج. يمكنكِ أيضاً التواصل معنا للمساعدة.' },
  ],
  'الحساب': [
    { q: 'كيف أتواصل مع خدمة العملاء؟', a: 'يمكنكِ التواصل معنا عبر الواتساب على +970 599 123 456 أو عبر البريد الإلكتروني info@saraline.ps' },
    { q: 'هل يمكنني تعديل بياناتي الشخصية؟', a: 'نعم، يمكنكِ تعديل بياناتكِ من صفحة "ملفي الشخصي" في حسابكِ.' },
  ],
};

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('الطلبات');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const currentFaqs = faqs[activeCategory] || [];

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center">الأسئلة الشائعة</h1>

        {/* Search */}
        <div className="relative mt-8 mb-8">
          <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9B938A]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحثي في الأسئلة..."
            className="w-full pr-11 pl-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] bg-white"
          />
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setOpenIndex(0); }}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat ? 'bg-[#C6A77B] text-white' : 'bg-white text-[#9B938A] border border-[#F0EBE6] hover:border-[#C6A77B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {currentFaqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-lg border border-[#F0EBE6] overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-right"
              >
                <span className="font-medium text-[#171717]">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-[#9B938A] shrink-0 mr-3 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4 text-[#9B938A] leading-relaxed text-sm border-t border-[#F0EBE6] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
