import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GripVertical, Eye, EyeOff, Save, Monitor, ExternalLink, RotateCcw } from 'lucide-react';
import { useThemeStore } from '@/stores/useThemeStore';
import { useUIStore } from '@/stores/useUIStore';

export default function AdminTheme() {
  const themeState = useThemeStore();
  const addToast = useUIStore((s) => s.addToast);
  const [selectedSection, setSelectedSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(true);

  const toggleVisibility = (id: string) => {
    const updated = themeState.sections.map((s) =>
      s.id === id && !s.fixed ? { ...s, visible: !s.visible } : s
    );
    themeState.updateSections(updated);
    addToast('تم تحديث حالة الرؤية للقسم');
  };

  const handleSave = () => {
    addToast('تم حفظ جميع تعديلات المظهر بنجاح!');
  };

  const handleReset = () => {
    if (confirm('هل أنتِ متأكدة من رغبتكِ في استعادة المظهر الافتراضي للموقع؟')) {
      themeState.resetToDefault();
      addToast('تمت استعادة الإعدادات الافتراضية');
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">تحرير المظهر</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#ea580c] border border-red-900/30 hover:bg-red-900/10 transition-colors"
          >
            <RotateCcw size={14} />
            <span>استعادة الافتراضي</span>
          </button>
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B] transition-colors"
            style={{ borderColor: '#333333' }}
          >
            {previewMode ? <EyeOff size={14} /> : <Monitor size={14} />}
            <span>{previewMode ? 'إخفاء المعاينة' : 'تشغيل المعاينة'}</span>
          </button>
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#C6A77B] border border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#171717] transition-colors"
          >
            <ExternalLink size={14} />
            <span>معاينة المتجر المباشر</span>
          </Link>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90"
            style={{ background: '#C6A77B' }}
          >
            <Save size={14} />
            <span>حفظ التعديلات</span>
          </button>
        </div>
      </div>

      <div className="flex gap-4" style={{ height: 'calc(100vh - 180px)', minHeight: '550px' }}>
        {/* 1. Sections sidebar builder */}
        <div
          className="w-72 shrink-0 overflow-y-auto p-4 flex flex-col justify-between"
          style={{ background: '#1E1E1E', border: '1px solid #333333', borderRadius: '8px' }}
        >
          <div>
            <h3 className="text-xs font-semibold text-[#6B6560] uppercase tracking-wider mb-3 px-2">أقسام ومكونات الموقع</h3>
            {themeState.sections.map((section) => (
              <div
                key={section.id}
                onClick={() => setSelectedSection(section.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors mb-1 ${
                  selectedSection === section.id ? 'bg-[#2A2A2A]' : 'hover:bg-[#2A2A2A]/50'
                }`}
              >
                {!section.fixed && (
                  <span className="text-[#6B6560] cursor-grab">
                    <GripVertical size={14} />
                  </span>
                )}
                <span className="text-sm">{section.icon}</span>
                <span className={`text-sm flex-1 ${selectedSection === section.id ? 'text-white font-medium' : 'text-[#9B938A]'}`}>
                  {section.name}
                </span>
                {!section.fixed && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleVisibility(section.id);
                    }}
                    className={`w-6 h-6 flex items-center justify-center rounded transition-colors ${
                      section.visible ? 'text-[#C6A77B] hover:bg-[#C6A77B]/10' : 'text-[#6B6560] hover:bg-neutral-800'
                    }`}
                  >
                    {section.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="p-2 bg-neutral-900/60 rounded border border-neutral-800/80 text-xs text-[#9B938A] leading-relaxed">
            💡 سياسة الأقسام: يمكنكِ إخفاء أو تفعيل أي قسم عبر أيقونة العين الجانبية، والضغط على اسم القسم لعرض وتخصيص تفاصيله بنقرة واحدة.
          </div>
        </div>

        {/* 2. Custom Customizer Form fields */}
        <div
          className="w-96 shrink-0 overflow-y-auto p-5"
          style={{ background: '#171717', border: '1px solid #333333', borderRadius: '8px' }}
        >
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neutral-800">
            <span className="text-lg">⚙️</span>
            <h3 className="text-white font-semibold text-base">
              تعديل: {themeState.sections.find((s) => s.id === selectedSection)?.name}
            </h3>
          </div>

          {/* FIELDS FOR HEADER */}
          {selectedSection === 'header' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">اسم المتجر / الشعار النصي</label>
                <input
                  type="text"
                  value={themeState.header.logoText}
                  onChange={(e) => themeState.updateHeader({ logoText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#9B938A] font-medium mb-3">
                  <input
                    type="checkbox"
                    checked={themeState.header.showAnnouncement}
                    onChange={(e) => themeState.updateHeader({ showAnnouncement: e.target.checked })}
                    className="accent-[#C6A77B] rounded"
                  />
                  <span>عرض شريط الإعلان أعلى الصفحة</span>
                </label>
              </div>

              {themeState.header.showAnnouncement && (
                <div>
                  <label className="text-xs text-[#9B938A] font-medium block mb-1.5">محتوى الإعلان</label>
                  <textarea
                    rows={3}
                    value={themeState.header.announcementText}
                    onChange={(e) => themeState.updateHeader({ announcementText: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                    style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                  />
                </div>
              )}
            </div>
          )}

          {/* FIELDS FOR HERO */}
          {selectedSection === 'hero' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">شارة التمييز العلوية (Badge)</label>
                <input
                  type="text"
                  value={themeState.hero.badge}
                  onChange={(e) => themeState.updateHero({ badge: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان العريض</label>
                <input
                  type="text"
                  value={themeState.hero.title}
                  onChange={(e) => themeState.updateHero({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">النص التفصيلي</label>
                <textarea
                  rows={4}
                  value={themeState.hero.subtitle}
                  onChange={(e) => themeState.updateHero({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص زر الانتقال</label>
                <input
                  type="text"
                  value={themeState.hero.btnText}
                  onChange={(e) => themeState.updateHero({ btnText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط الزر (المسار)</label>
                <input
                  type="text"
                  value={themeState.hero.btnLink}
                  onChange={(e) => themeState.updateHero({ btnLink: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط صورة الواجهة الإعلانية</label>
                <input
                  type="text"
                  value={themeState.hero.image}
                  onChange={(e) => themeState.updateHero({ image: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
                <p className="text-[11px] text-[#6B6560] mt-1">مثال: /assets/hero-main.jpg</p>
              </div>
            </div>
          )}

          {/* FIELDS FOR TRUST */}
          {selectedSection === 'trust' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">لون خلفية شريط الثقة</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={themeState.trust.bg}
                    onChange={(e) => themeState.updateTrust({ bg: e.target.value })}
                    className="w-10 h-10 rounded cursor-pointer bg-transparent border border-neutral-700"
                  />
                  <span className="text-xs text-[#9B938A] font-mono">{themeState.trust.bg}</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة الأولى 🛡️</label>
                <input
                  type="text"
                  value={themeState.trust.badge1}
                  onChange={(e) => themeState.updateTrust({ badge1: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة الثانية 🚚</label>
                <input
                  type="text"
                  value={themeState.trust.badge2}
                  onChange={(e) => themeState.updateTrust({ badge2: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة الثالثة 💳</label>
                <input
                  type="text"
                  value={themeState.trust.badge3}
                  onChange={(e) => themeState.updateTrust({ badge3: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة الرابعة 📞</label>
                <input
                  type="text"
                  value={themeState.trust.badge4}
                  onChange={(e) => themeState.updateTrust({ badge4: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR CATEGORIES */}
          {selectedSection === 'categories' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عنوان قسم الفئات</label>
                <input
                  type="text"
                  value={themeState.categories.title}
                  onChange={(e) => themeState.updateCategories({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان الفرعي أو التوصيف</label>
                <textarea
                  rows={3}
                  value={themeState.categories.subtitle}
                  onChange={(e) => themeState.updateCategories({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR BESTSELLERS */}
          {selectedSection === 'bestsellers' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عنوان قسم الأكثر مبيعاً</label>
                <input
                  type="text"
                  value={themeState.bestsellers.title}
                  onChange={(e) => themeState.updateBestsellers({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">التوصيف الفرعي</label>
                <textarea
                  rows={2}
                  value={themeState.bestsellers.subtitle}
                  onChange={(e) => themeState.updateBestsellers({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عدد المنتجات المعروضة</label>
                <select
                  value={themeState.bestsellers.count}
                  onChange={(e) => themeState.updateBestsellers({ count: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none bg-[#1E1E1E]"
                  style={{ border: '1px solid #333333' }}
                >
                  <option value={4}>4 منتجات (خط مستقيم)</option>
                  <option value={8}>8 منتجات (خطين متتاليين)</option>
                  <option value={12}>12 من المنتجات</option>
                </select>
              </div>
            </div>
          )}

          {/* FIELDS FOR NEWARRIVALS */}
          {selectedSection === 'newarrivals' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عنوان قسم وصل حديثاً</label>
                <input
                  type="text"
                  value={themeState.newarrivals.title}
                  onChange={(e) => themeState.updateNewarrivals({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">التوصيف الفرعي</label>
                <textarea
                  rows={2}
                  value={themeState.newarrivals.subtitle}
                  onChange={(e) => themeState.updateNewarrivals({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عدد المنتجات المعروضة</label>
                <select
                  value={themeState.newarrivals.count}
                  onChange={(e) => themeState.updateNewarrivals({ count: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none bg-[#1E1E1E]"
                  style={{ border: '1px solid #333333' }}
                >
                  <option value={4}>4 منتجات (خط مستقيم)</option>
                  <option value={8}>8 منتجات (خطين متتاليين)</option>
                  <option value={12}>12 من المنتجات</option>
                </select>
              </div>
            </div>
          )}

          {/* FIELDS FOR FEATURED COLLECTION */}
          {selectedSection === 'collection' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">شارة / عنوان تصنيفي فرعي (Subtitle)</label>
                <input
                  type="text"
                  value={themeState.collection.subtitle}
                  onChange={(e) => themeState.updateCollection({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان الرئيسي للتشكيلة الفريدة</label>
                <input
                  type="text"
                  value={themeState.collection.title}
                  onChange={(e) => themeState.updateCollection({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">التفاصيل / نص الوصف</label>
                <textarea
                  rows={4}
                  value={themeState.collection.description}
                  onChange={(e) => themeState.updateCollection({ description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص الزر</label>
                <input
                  type="text"
                  value={themeState.collection.btnText}
                  onChange={(e) => themeState.updateCollection({ btnText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط التحويل</label>
                <input
                  type="text"
                  value={themeState.collection.btnLink}
                  onChange={(e) => themeState.updateCollection({ btnLink: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط صورة الخلفية للتشكيلة</label>
                <input
                  type="text"
                  value={themeState.collection.image}
                  onChange={(e) => themeState.updateCollection({ image: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR GIFTING */}
          {selectedSection === 'gifting' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">شارة التمييز الصغيرة</label>
                <input
                  type="text"
                  value={themeState.gifting.badge}
                  onChange={(e) => themeState.updateGifting({ badge: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان الأساسي لقسم الإهداء</label>
                <input
                  type="text"
                  value={themeState.gifting.title}
                  onChange={(e) => themeState.updateGifting({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الوصف النصي</label>
                <textarea
                  rows={4}
                  value={themeState.gifting.description}
                  onChange={(e) => themeState.updateGifting({ description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة المكتوبة (1)</label>
                <input
                  type="text"
                  value={themeState.gifting.feature1}
                  onChange={(e) => themeState.updateGifting({ feature1: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة المكتوبة (2)</label>
                <input
                  type="text"
                  value={themeState.gifting.feature2}
                  onChange={(e) => themeState.updateGifting({ feature2: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الميزة المكتوبة (3)</label>
                <input
                  type="text"
                  value={themeState.gifting.feature3}
                  onChange={(e) => themeState.updateGifting({ feature3: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص زر التصفح</label>
                <input
                  type="text"
                  value={themeState.gifting.btnText}
                  onChange={(e) => themeState.updateGifting({ btnText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط صورة الهدايا</label>
                <input
                  type="text"
                  value={themeState.gifting.image}
                  onChange={(e) => themeState.updateGifting({ image: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR INSTAGRAM */}
          {selectedSection === 'instagram' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط معرف إنستغرام (Handle)</label>
                <input
                  type="text"
                  value={themeState.instagram.handle}
                  onChange={(e) => themeState.updateInstagram({ handle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
                <p className="text-[11px] text-[#6B6560] mt-1">مثال: @Saraline_Pal</p>
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان الرئيسي للشبكة الاجتماعية</label>
                <input
                  type="text"
                  value={themeState.instagram.title}
                  onChange={(e) => themeState.updateInstagram({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان الفرعي المعبر</label>
                <textarea
                  rows={2}
                  value={themeState.instagram.subtitle}
                  onChange={(e) => themeState.updateInstagram({ subtitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR NEWSLETTER */}
          {selectedSection === 'newsletter' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">لون خلفية النشرة البريدية</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={themeState.newsletter.bg}
                    onChange={(e) => themeState.updateNewsletter({ bg: e.target.value })}
                    className="w-10 h-10 rounded cursor-pointer bg-transparent border border-neutral-700"
                  />
                  <span className="text-xs text-[#9B938A] font-mono">{themeState.newsletter.bg}</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عنوان النشرة البريدية</label>
                <input
                  type="text"
                  value={themeState.newsletter.title}
                  onChange={(e) => themeState.updateNewsletter({ title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">وصف النشرة البريدية</label>
                <textarea
                  rows={3}
                  value={themeState.newsletter.description}
                  onChange={(e) => themeState.updateNewsletter({ description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص تلميح الإدخال (Placeholder)</label>
                <input
                  type="text"
                  value={themeState.newsletter.placeholder}
                  onChange={(e) => themeState.updateNewsletter({ placeholder: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص زر الاشتراك</label>
                <input
                  type="text"
                  value={themeState.newsletter.btnText}
                  onChange={(e) => themeState.updateNewsletter({ btnText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}

          {/* FIELDS FOR FOOTER */}
          {selectedSection === 'footer' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">عن الماركة (سيرة موجزة بالفوتر)</label>
                <textarea
                  rows={4}
                  value={themeState.footer.description}
                  onChange={(e) => themeState.updateFooter({ description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none font-sans"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">البريد الإلكتروني للتواصل</label>
                <input
                  type="email"
                  value={themeState.footer.email}
                  onChange={(e) => themeState.updateFooter({ email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رقم الهاتف / واتساب</label>
                <input
                  type="text"
                  value={themeState.footer.phone}
                  onChange={(e) => themeState.updateFooter({ phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">فرع المتجر / العنوان</label>
                <input
                  type="text"
                  value={themeState.footer.address}
                  onChange={(e) => themeState.updateFooter({ address: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>

              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط إنستغرام الكامل للفوتر</label>
                <input
                  type="text"
                  value={themeState.footer.instaUrl}
                  onChange={(e) => themeState.updateFooter({ instaUrl: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* 3. Real-time Store frontend view IFrame */}
        <div
          className="flex-1 rounded-lg overflow-hidden flex flex-col"
          style={{ background: '#FAF8F6', border: '1px solid #333333' }}
        >
          {previewMode ? (
            <div className="flex-1 w-full relative">
              <iframe src="/" className="w-full h-full border-0 absolute inset-0" title="Live Website Preview" />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-zinc-400">
              <Monitor size={48} className="text-[#6B6560] mb-3" />
              <p className="text-[#9B938A] text-sm">شاشة المعاينة الحية مغلقة حالياً</p>
              <button
                onClick={() => setPreviewMode(true)}
                className="mt-3 text-xs text-[#C6A77B] underline hover:text-[#b0936b]"
              >
                انقري هنا لتفعيل المعاينة الحقيقية
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
