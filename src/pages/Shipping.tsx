import { Truck, Package, Clock, MapPin } from 'lucide-react';
import { shippingRegions } from '@/data/products';

const features = [
  { icon: Truck, title: 'توصيل سريع', desc: 'نقوم بالتوصيل خلال 2-5 أيام عمل' },
  { icon: Package, title: 'تغليف آمن', desc: 'كل طلبية مغلّفة بعناية فائقة' },
  { icon: Clock, title: 'تتبع الطلب', desc: 'تتبعي طلبكِ في كل مرحلة' },
  { icon: MapPin, title: 'تغطية شاملة', desc: 'نوصل لجميع المدن في فلسطين' },
];

export default function Shipping() {
  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center">الشحن والتوصيل</h1>
        <p className="text-[#9B938A] text-center mt-3">معلومات عن الشحن والتوصيل لجميع المناطق</p>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#F0EBE6] p-5 text-center">
              <f.icon size={24} className="text-[#C6A77B] mx-auto" />
              <h3 className="font-medium text-[#171717] mt-3 text-sm">{f.title}</h3>
              <p className="text-xs text-[#9B938A] mt-1">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Regions table */}
        <div className="mt-12 bg-white rounded-xl border border-[#F0EBE6] overflow-hidden">
          <div className="p-5 border-b border-[#F0EBE6]">
            <h2 className="font-display text-xl font-medium text-[#171717]">تكاليف التوصيل</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-[#FAF8F6]">
                <th className="text-right px-5 py-3 text-xs font-semibold text-[#9B938A] uppercase tracking-wider">المنطقة</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-[#9B938A] uppercase tracking-wider">التكلفة</th>
                <th className="text-center px-5 py-3 text-xs font-semibold text-[#9B938A] uppercase tracking-wider">مدة التوصيل</th>
              </tr>
            </thead>
            <tbody>
              {shippingRegions.map((r) => (
                <tr key={r.id} className="border-t border-[#F0EBE6]">
                  <td className="px-5 py-4 text-sm text-[#171717]">{r.name}</td>
                  <td className="px-5 py-4 text-sm text-center font-medium text-[#C6A77B]">{r.cost}₪</td>
                  <td className="px-5 py-4 text-sm text-center text-[#9B938A]">2-5 أيام عمل</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-[#E7D7C9] rounded-xl p-6">
          <h3 className="font-semibold text-[#171717] mb-3">الشحن المجاني</h3>
          <p className="text-sm text-[#171717]/80">نقدم شحن مجاني على جميع الطلبات التي تزيد عن 200₪.</p>
        </div>
      </div>
    </div>
  );
}
