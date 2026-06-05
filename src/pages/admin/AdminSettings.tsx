import { useState } from 'react';
import { Store, CreditCard, Truck, Bell, Users, Save } from 'lucide-react';
import { useUIStore } from '@/stores/useUIStore';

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
  const { logoText, logoImage, updateLogoSettings, addToast } = useUIStore();
  const [tempLogoText, setTempLogoText] = useState(logoText);
  const [tempLogoImage, setTempLogoImage] = useState(logoImage);

  const handleSave = () => {
    updateLogoSettings(tempLogoText, tempLogoImage);
    addToast('تم حفظ إعدادات الشعار والمتجر بنجاح!', 'success');
  };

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
              <h3 className="text-white font-semibold pb-3" style={{ borderBottom: '1px solid #333333' }}>إعدادات المتجر والشعار</h3>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">اسم المتجر (نص الشعار)</label>
                <input 
                  type="text" 
                  value={tempLogoText} 
                  onChange={(e) => setTempLogoText(e.target.value)} 
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" 
                  style={{ background: '#171717', border: '1px solid #333333' }} 
                />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">رابط صورة الشعار (اختياري - يعلو نص الشعار إذا تم توفيره)</label>
                <input 
                  type="text" 
                  value={tempLogoImage} 
                  onChange={(e) => setTempLogoImage(e.target.value)} 
                  placeholder="https://example.com/logo.png"
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none font-mono text-left" 
                  dir="ltr" 
                  style={{ background: '#171717', border: '1px solid #333333' }} 
                />
                <p className="text-[11px] text-[#6B6560] mt-1">يمكنك استخدام رابط لأي صورة شعار شفافة (PNG) أو اختيار أحد الشعارات الجاهزة بالأسفل.</p>
              </div>

              {/* Logo Preview and Fast selection */}
              <div className="p-4 rounded-lg space-y-3" style={{ background: '#171717', border: '1px solid #333333' }}>
                <span className="text-xs text-[#9B938A] block">معاينة الشعار الحالي:</span>
                <div className="h-16 flex items-center justify-center bg-[#FAF8F6] rounded-md p-2">
                  {tempLogoImage ? (
                    <img src={tempLogoImage} alt="Logo Preview" className="h-10 max-h-12 w-auto object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-[#171717] font-display text-xl font-bold">{tempLogoText}</span>
                  )}
                </div>

                <span className="text-xs text-[#9B938A] block mt-2">شعارات تجريبية سريعة:</span>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    type="button" 
                    onClick={() => {
                      setTempLogoImage('');
                      addToast('تم اختيار الشعار النصي الافتراضي', 'info');
                    }}
                    className={`px-2 py-1.5 rounded text-xs border text-center transition-all ${!tempLogoImage ? 'border-[#C6A77B] text-[#C6A77B] bg-[#C6A77B]/10' : 'border-[#333333] text-white hover:bg-white/5'}`}
                  >
                    نصي فقط
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setTempLogoImage('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80');
                      addToast('تم اختيار شعار تجريدي ذهبي تجريبي', 'info');
                    }}
                    className={`px-2 py-1.5 rounded text-xs border text-center transition-all ${tempLogoImage.includes('photo-1618005182384') ? 'border-[#C6A77B] text-[#C6A77B] bg-[#C6A77B]/10' : 'border-[#333333] text-white hover:bg-white/5'}`}
                  >
                    أيقونة تجريدية
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setTempLogoImage('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&q=80');
                      addToast('تم اختيار شعار ماسي تجريبي', 'info');
                    }}
                    className={`px-2 py-1.5 rounded text-xs border text-center transition-all ${tempLogoImage.includes('photo-1515562141207') ? 'border-[#C6A77B] text-[#C6A77B] bg-[#C6A77B]/10' : 'border-[#333333] text-white hover:bg-white/5'}`}
                  >
                    أيقونة مجوهرات
                  </button>
                </div>
              </div>

              <div><label className="text-xs text-[#9B938A] block mb-1">البريد الإلكتروني للعملاء</label><input type="email" defaultValue="info@saraline.ps" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">رقم الهاتف للتواصل</label><input type="tel" defaultValue="+970 599 123 456" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">وصف المتجر القصير</label><textarea rows={2} defaultValue="فخامة تليق بكِ" className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: '#171717', border: '1px solid #333333' }} /></div>
              <div><label className="text-xs text-[#9B938A] block mb-1">العملة الافتراضية</label>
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

          <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#171717] mt-6 hover:opacity-90" style={{ background: '#C6A77B' }}>
            <Save size={14} /> حفظ الإعدادات
          </button>
        </div>
      </div>
    </div>
  );
}
