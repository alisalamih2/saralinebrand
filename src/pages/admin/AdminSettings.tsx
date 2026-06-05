import { useState } from 'react';
import { Store, CreditCard, Truck, Bell, Users, Save } from 'lucide-react';

const settingTabs = [
  { id: 'general', label: 'عام', icon: Store },
  { id: 'payment', label: 'الدفع', icon: CreditCard },
  { id: 'shipping', label: 'الشحن', icon: Truck },
  { id: 'notifications', label: 'الإشعارات', icon: Bell },
  { id: 'users', label: 'المستخدمين', icon: Users },
];

const adminUsers = [
  { id: 1, name: 'مدير النظام', email: 'admin@saraline.ps', role: 'مدير', status: 'active' },
  { id: 2, name: 'محرر المحتوى', email: 'editor@saraline.ps', role: 'محرر', status: 'active' },
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">الإعدادات</h1>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 shrink-0 space-y-1">
          {settingTabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors text-right ${
                activeTab === tab.id ? 'text-white font-medium bg-[#2A2A2A]' : 'text-[#9B938A] hover:text-white hover:bg-[#2A2A2A]/50'
              }`}>
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 rounded-lg p-6" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          {activeTab === 'general' && (
            <div className="space-y-5 max-w-lg">
              <h3 className="text-white font-semibold pb-3" style={{ borderBottom: '1px solid #333333' }}>إعدادات المتجر</h3>
              <div><label className="text-xs text-[#9B938A] block mb-1">اسم المتجر</label><input type="text" defaultValue="Saraline" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">البريد الإلكتروني</label><input type="email" defaultValue="info@saraline.ps" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">رقم الهاتف</label><input type="tel" defaultValue="+970 599 123 456" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">الوصف</label><textarea rows={2} defaultValue="فخامة تليق بكِ" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">العملة</label>
                <select className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}>
                  <option>₪ شيكل</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="space-y-5 max-w-lg">
              <h3 className="text-white font-semibold pb-3" style={{ borderBottom: '1px solid #333333' }}>إعدادات الدفع</h3>
              <div className="border-2 border-[#C6A77B] rounded-lg p-4" style={{ background: 'rgba(198,167,123,0.05)' }}>
                <label className="flex items-center gap-3">
                  <input type="radio" checked readOnly className="accent-[#C6A77B]" />
                  <div><p className="text-white font-medium">الدفع عند الاستلام (COD)</p><p className="text-xs text-[#9B938A]">الطريقة الوحيدة المتاحة حالياً</p></div>
                </label>
              </div>
              <div><label className="text-xs text-[#9B938A] block mb-1">تعليمات الدفع</label><textarea rows={3} defaultValue="ادفعي نقداً عند استلام طلبكِ. تأكدي من فحص المنتج قبل الدفع." className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-5 max-w-lg">
              <h3 className="text-white font-semibold pb-3" style={{ borderBottom: '1px solid #333333' }}>إعدادات الشحن</h3>
              {[
                { id: 'west-bank', name: 'الضفة الغربية', cost: 20 },
                { id: 'jerusalem', name: 'القدس', cost: 30 },
                { id: 'inside', name: 'الداخل (48)', cost: 70 },
              ].map((r) => (
                <div key={r.id} className="flex items-center gap-4">
                  <span className="text-sm text-white flex-1">{r.name}</span>
                  <input type="number" defaultValue={r.cost} className="w-24 px-3 py-2 rounded-lg text-sm text-white outline-none text-center" style={{ background: '#171717', border: '1px solid #333333' }} />
                  <span className="text-sm text-[#9B938A]">₪</span>
                </div>
              ))}
              <div className="pt-4" style={{ borderTop: '1px solid #333333' }}>
                <label className="text-xs text-[#9B938A] block mb-1">الشحن المجاني من</label>
                <div className="flex items-center gap-2"><input type="number" defaultValue={200} className="w-24 px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /><span className="text-sm text-[#9B938A]">₪</span></div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5 max-w-lg">
              <h3 className="text-white font-semibold pb-3" style={{ borderBottom: '1px solid #333333' }}>إعدادات الإشعارات</h3>
              {[
                { label: 'إشعارات الطلبات الجديدة', desc: 'إرسال إشعار عند استلام طلب جديد' },
                { label: 'إشعارات المخزون المنخفض', desc: 'تنبيه عند انخفاض مخزون أي منتج' },
                { label: 'إشعارات المراجعات الجديدة', desc: 'إشعار عند استلام مراجعة جديدة' },
              ].map((n, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div><p className="text-sm text-white">{n.label}</p><p className="text-xs text-[#9B938A]">{n.desc}</p></div>
                  <div className="w-11 h-[22px] rounded-full bg-[#C6A77B] relative cursor-pointer shrink-0"><div className="absolute top-[2px] left-[21px] w-[18px] h-[18px] rounded-full bg-white shadow" /></div>
                </div>
              ))}
              <div className="pt-4" style={{ borderTop: '1px solid #333333' }}>
                <label className="text-xs text-[#9B938A] block mb-1">رقم واتساب للإشعارات</label>
                <input type="tel" defaultValue="+970 599 123 456" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3" style={{ borderBottom: '1px solid #333333' }}>
                <h3 className="text-white font-semibold">المستخدمين</h3>
                <button className="px-4 py-2 rounded-lg text-sm text-[#171717] font-medium hover:opacity-90" style={{ background: '#C6A77B' }}>إضافة مستخدم</button>
              </div>
              <div className="rounded-lg overflow-hidden" style={{ border: '1px solid #333333' }}>
                <table className="w-full">
                  <thead><tr style={{ background: '#171717' }}>
                    {['الاسم', 'البريد', 'الدور', 'الحالة'].map((h) => <th key={h} className="text-right px-4 py-3 text-xs font-semibold text-[#6B6560]">{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {adminUsers.map((u) => (
                      <tr key={u.id} style={{ borderBottom: '1px solid #333333' }}>
                        <td className="px-4 py-3 text-sm text-white">{u.name}</td>
                        <td className="px-4 py-3 text-sm text-[#9B938A]">{u.email}</td>
                        <td className="px-4 py-3 text-sm text-[#C6A77B]">{u.role}</td>
                        <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(76,175,80,0.15)] text-[#4CAF50]">نشط</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#171717] mt-6 hover:opacity-90" style={{ background: '#C6A77B' }}>
            <Save size={14} /> حفظ الإعدادات
          </button>
        </div>
      </div>
    </div>
  );
}
