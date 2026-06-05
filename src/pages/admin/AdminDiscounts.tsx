import { useState } from 'react';
import { Plus, Tag, Calendar, Trash2 } from 'lucide-react';

const initialDiscounts = [
  { id: 1, code: 'SARALINE15', type: 'percent' as const, value: 15, minOrder: 100, usage: 45, limit: 100, expiry: '2025-07-01', status: 'active' as const },
  { id: 2, code: 'WELCOME50', type: 'fixed' as const, value: 50, minOrder: 200, usage: 89, limit: 200, expiry: '2025-12-31', status: 'active' as const },
  { id: 3, code: 'FREESHIP', type: 'shipping' as const, value: 0, minOrder: 150, usage: 34, limit: 50, expiry: '2025-06-30', status: 'active' as const },
  { id: 4, code: 'RAMADAN25', type: 'percent' as const, value: 25, minOrder: 300, usage: 120, limit: 120, expiry: '2025-04-01', status: 'expired' as const },
];

const typeLabels: Record<string, string> = { percent: 'نسبة مئوية', fixed: 'مبلغ ثابت', shipping: 'شحن مجاني' };
const statusStyles: Record<string, string> = { active: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]', expired: 'bg-[rgba(107,101,96,0.15)] text-[#6B6560]', disabled: 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]' };
const statusLabels: Record<string, string> = { active: 'نشط', expired: 'منتهي', disabled: 'معطل' };

export default function AdminDiscounts() {
  const [discounts, setDiscounts] = useState(initialDiscounts);
  const [showModal, setShowModal] = useState(false);
  const [tab, setTab] = useState<'active' | 'past'>('active');

  const filtered = discounts.filter((d) => tab === 'active' ? d.status === 'active' : d.status !== 'active');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">الخصومات</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90" style={{ background: '#C6A77B' }}>
          <Plus size={16} /> إنشاء خصم
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('active')} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${tab === 'active' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#9B938A] border border-[#333333]'}`}>نشط</button>
        <button onClick={() => setTab('past')} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${tab === 'past' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#9B938A] border border-[#333333]'}`}>سابق</button>
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <table className="w-full">
          <thead><tr style={{ background: '#171717' }}>
            {['الكود', 'النوع', 'القيمة', 'الحد الأدنى', 'الاستخدام', 'الانتهاء', 'الحالة', ''].map((h) => (
              <th key={h} className="text-right px-4 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((d) => (
              <tr key={d.id} className="hover:bg-[#2A2A2A] transition-colors" style={{ borderBottom: '1px solid #333333' }}>
                <td className="px-4 py-3.5"><div className="flex items-center gap-2"><Tag size={14} className="text-[#C6A77B]" /><span className="text-sm text-white font-mono">{d.code}</span></div></td>
                <td className="px-4 py-3.5 text-sm text-[#9B938A]">{typeLabels[d.type]}</td>
                <td className="px-4 py-3.5 text-sm text-white font-medium">{d.type === 'percent' ? `${d.value}%` : d.type === 'fixed' ? `${d.value}₪` : 'شحن مجاني'}</td>
                <td className="px-4 py-3.5 text-sm text-[#9B938A]">{d.minOrder}₪</td>
                <td className="px-4 py-3.5 text-sm text-[#9B938A]">{d.usage}/{d.limit}</td>
                <td className="px-4 py-3.5 text-sm text-[#9B938A]">{d.expiry}</td>
                <td className="px-4 py-3.5"><span className={`text-xs px-2 py-0.5 rounded-full ${statusStyles[d.status]}`}>{statusLabels[d.status]}</span></td>
                <td className="px-4 py-3.5"><button onClick={() => setDiscounts(discounts.filter((x) => x.id !== d.id))} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.1)] text-[#6B6560] hover:text-[#EF5350]"><Trash2 size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-md rounded-xl p-6" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <h2 className="text-white font-semibold text-lg mb-6 pb-4" style={{ borderBottom: '1px solid #333333' }}>إنشاء خصم جديد</h2>
            <div className="space-y-4">
              <div><label className="text-xs text-[#9B938A] block mb-1">نوع الخصم</label>
                <div className="flex gap-2">
                  {[{ v: 'percent', l: 'نسبة مئوية' }, { v: 'fixed', l: 'مبلغ ثابت' }, { v: 'shipping', l: 'شحن مجاني' }].map((t) => (
                    <label key={t.v} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border cursor-pointer text-sm" style={{ borderColor: '#333333' }}>
                      <input type="radio" name="dtype" className="accent-[#C6A77B]" /> <span className="text-[#9B938A]">{t.l}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div><label className="text-xs text-[#9B938A] block mb-1">كود الكوبون</label>
                <input type="text" placeholder="SARALINE20" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none font-mono" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-[#9B938A] block mb-1">قيمة الخصم</label><input type="number" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
                <div><label className="text-xs text-[#9B938A] block mb-1">الحد الأدنى للطلب</label><input type="number" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-[#9B938A] block mb-1">عدد الاستخدامات</label><input type="number" placeholder="غير محدود" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
                <div><label className="text-xs text-[#9B938A] block mb-1">تاريخ الانتهاء</label><input type="date" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4" style={{ borderTop: '1px solid #333333' }}>
              <button onClick={() => setShowModal(false)} className="flex-1 px-5 py-2.5 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B]" style={{ borderColor: '#333333' }}>إلغاء</button>
              <button onClick={() => setShowModal(false)} className="flex-1 px-5 py-2.5 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90" style={{ background: '#C6A77B' }}>إنشاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
