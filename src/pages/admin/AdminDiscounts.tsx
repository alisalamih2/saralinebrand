import { useState } from 'react';
import { Plus, Tag, Trash2 } from 'lucide-react';
import { useCatalogStore } from '@/stores/useCatalogStore';

const typeLabels: Record<string, string> = { percent: 'نسبة مئوية', fixed: 'مبلغ ثابت', shipping: 'شحن مجاني' };
const statusStyles: Record<string, string> = { active: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]', expired: 'bg-[rgba(107,101,96,0.15)] text-[#6B6560]', disabled: 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]' };
const statusLabels: Record<string, string> = { active: 'نشط', expired: 'منتهي', disabled: 'معطل' };

export default function AdminDiscounts() {
  const { discounts, addDiscount, deleteDiscount } = useCatalogStore();
  const [showModal, setShowModal] = useState(false);
  const [tab, setTab] = useState<'active' | 'past'>('active');

  // Form State
  const [formType, setFormType] = useState<'percent' | 'fixed' | 'shipping'>('percent');
  const [formCode, setFormCode] = useState('');
  const [formValue, setFormValue] = useState(0);
  const [formMinOrder, setFormMinOrder] = useState(0);
  const [formLimit, setFormLimit] = useState(100);
  const [formExpiry, setFormExpiry] = useState('');

  const filtered = discounts.filter((d) => tab === 'active' ? d.status === 'active' : d.status !== 'active');

  const handleOpenAdd = () => {
    setFormType('percent');
    setFormCode(`SL-${Math.floor(10 + Math.random() * 90)}OFF`);
    setFormValue(15);
    setFormMinOrder(100);
    setFormLimit(150);
    setFormExpiry('2025-12-31');
    setShowModal(true);
  };

  const handleCreate = () => {
    if (!formCode.trim()) {
      alert('الرجاء إدخال كود الكوبون.');
      return;
    }
    addDiscount({
      code: formCode.trim().toUpperCase(),
      type: formType,
      value: formType === 'shipping' ? 0 : Number(formValue),
      minOrder: Number(formMinOrder),
      limit: Number(formLimit),
      expiry: formExpiry || '2025-12-31',
      status: 'active',
    });
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">الخصومات</h1>
        <button onClick={handleOpenAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>
          <Plus size={16} /> إنشاء خصم
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('active')} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${tab === 'active' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#9B938A] border border-[#333333]'}`}>نشط</button>
        <button onClick={() => setTab('past')} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${tab === 'past' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#9B938A] border border-[#333333]'}`}>سابق</button>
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
                <td className="px-4 py-3.5">
                  <button onClick={() => deleteDiscount(d.id)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.1)] text-[#6B6560] hover:text-[#EF5350] cursor-pointer">
                    <Trash2 size={14} />
                  </button>
                </td>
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
                  {(['percent', 'fixed', 'shipping'] as const).map((t) => (
                    <button key={t} onClick={() => setFormType(t)}
                      className={`flex-1 py-2 rounded-lg border cursor-pointer text-sm text-center transition-colors ${
                        formType === t ? 'border-[#C6A77B] text-[#C6A77B] bg-[rgba(198,167,123,0.1)]' : 'border-[#333333] text-[#9B938A]'
                      }`}>
                      {typeLabels[t]}
                    </button>
                  ))}
                </div>
              </div>
              <div><label className="text-xs text-[#9B938A] block mb-1">كود الكوبون</label>
                <input type="text" value={formCode} onChange={(e) => setFormCode(e.target.value)} placeholder="SARALINE20" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none font-mono" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              {formType !== 'shipping' && (
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-xs text-[#9B938A] block mb-1">قيمة الخصم ({formType === 'percent' ? '%' : '₪'})</label>
                    <input type="number" value={formValue} onChange={(e) => setFormValue(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
                  </div>
                  <div><label className="text-xs text-[#9B938A] block mb-1">الحد الأدنى للطلب</label>
                    <input type="number" value={formMinOrder} onChange={(e) => setFormMinOrder(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-[#9B938A] block mb-1">عدد الاستخدامات</label>
                  <input type="number" value={formLimit} onChange={(e) => setFormLimit(Number(e.target.value))} placeholder="غير محدود" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
                </div>
                <div><label className="text-xs text-[#9B938A] block mb-1">تاريخ الانتهاء</label>
                  <input type="date" value={formExpiry} onChange={(e) => setFormExpiry(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4" style={{ borderTop: '1px solid #333333' }}>
              <button onClick={() => setShowModal(false)} className="flex-1 px-5 py-2.5 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B] cursor-pointer" style={{ borderColor: '#333333' }}>إلغاء</button>
              <button onClick={handleCreate} className="flex-1 px-5 py-2.5 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>إنشاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
