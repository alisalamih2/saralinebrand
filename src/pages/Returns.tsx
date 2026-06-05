import { RefreshCcw, Check, X, Clock, Package } from 'lucide-react';

const steps = [
  { icon: Package, title: 'تواصلي معنا', desc: 'أرسلي طلب الإرجاع عبر الواتساب أو البريد' },
  { icon: RefreshCcw, title: 'تأكيد الطلب', desc: 'سنقوم بمراجعة طلبكِ والرد خلال 24 ساعة' },
  { icon: Clock, title: 'إعادة المنتج', desc: 'أعيدي المنتج في التغليف الأصلي مع الفاتورة' },
  { icon: Check, title: 'استرداد المبلغ', desc: 'سيتم استرداد المبلغ خلال 5-7 أيام عمل' },
];

const conditions = [
  { valid: true, text: '14 يوم من تاريخ الاستلام' },
  { valid: true, text: 'المنتج في حالته الأصلية' },
  { valid: true, text: 'التغليف الأصلي سليم' },
  { valid: false, text: 'المنتجات المخصصة أو المُعدّلة' },
  { valid: false, text: 'المنتجات المستخدمة أو التالفة' },
];

export default function Returns() {
  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center">سياسة الإرجاع</h1>
        <p className="text-[#9B938A] text-center mt-3">راحتكِ تهمنا. إليكِ كل ما تحتاجين معرفته عن الإرجاع</p>

        {/* Steps */}
        <div className="mt-12">
          <h2 className="font-display text-xl font-medium text-[#171717] mb-6">خطوات الإرجاع</h2>
          <div className="flex flex-col md:flex-row items-stretch gap-4">
            {steps.map((step, i) => (
              <div key={i} className="flex-1 bg-white rounded-xl border border-[#F0EBE6] p-5 text-center relative">
                <div className="w-12 h-12 mx-auto rounded-full bg-[rgba(198,167,123,0.1)] flex items-center justify-center">
                  <step.icon size={20} className="text-[#C6A77B]" />
                </div>
                <div className="absolute top-5 left-0 w-full hidden md:block">
                  {i < steps.length - 1 && (
                    <div className="w-full border-t-2 border-dashed border-[#E7D7C9] absolute top-6" style={{ left: '60%' }} />
                  )}
                </div>
                <h3 className="font-semibold text-[#171717] mt-3 text-sm">{step.title}</h3>
                <p className="text-xs text-[#9B938A] mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conditions */}
        <div className="mt-12 bg-white rounded-xl border border-[#F0EBE6] p-6">
          <h2 className="font-display text-xl font-medium text-[#171717] mb-4">شروط الإرجاع</h2>
          <div className="space-y-3">
            {conditions.map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                {c.valid ? (
                  <Check size={18} className="text-[#4CAF50] shrink-0" />
                ) : (
                  <X size={18} className="text-[#D32F2F] shrink-0" />
                )}
                <span className={`text-sm ${c.valid ? 'text-[#171717]' : 'text-[#9B938A]'}`}>{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
