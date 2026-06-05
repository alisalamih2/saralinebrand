import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GripVertical, Eye, EyeOff, Copy, Trash2, Save, Monitor, ExternalLink } from 'lucide-react';

const sections = [
  { id: 'header', name: 'الهيدر', icon: '\uD83D\uDD1D', visible: true, fixed: true },
  { id: 'hero', name: 'القسم الرئيسي', icon: '\uD83D\uDBC2', visible: true, fixed: false },
  { id: 'trust', name: 'شريط الثقة', icon: '\uD83D\uDEE1', visible: true, fixed: false },
  { id: 'categories', name: 'التصنيفات', icon: '\uD83D\uDCC2', visible: true, fixed: false },
  { id: 'bestsellers', name: 'الأكثر مبيعاً', icon: '\u2B50', visible: true, fixed: false },
  { id: 'newarrivals', name: 'وصل حديثاً', icon: '\u2728', visible: true, fixed: false },
  { id: 'collection', name: 'تشكيلة مميزة', icon: '\uD83D\uDC8E', visible: true, fixed: false },
  { id: 'gifting', name: 'الهدايا', icon: '\uD83C\uDF81', visible: true, fixed: false },
  { id: 'instagram', name: 'إنستغرام', icon: '\uD83D\uDCF7', visible: true, fixed: false },
  { id: 'newsletter', name: 'النشرة البريدية', icon: '\uD83D\uDCE7', visible: true, fixed: false },
  { id: 'footer', name: 'الفوتر', icon: '\uD83D\uDD3B', visible: true, fixed: true },
];

export default function AdminTheme() {
  const [sectionList, setSectionList] = useState(sections);
  const [selectedSection, setSelectedSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(false);

  const toggleVisibility = (id: string) => {
    setSectionList(sectionList.map((s) => s.id === id && !s.fixed ? { ...s, visible: !s.visible } : s));
  };

  const toggleFixed = (id: string) => {
    return sectionList.find((s) => s.id === id)?.fixed ?? false;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">المظهر</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B] transition-colors"
            style={{ borderColor: '#333333' }}
          >
            {previewMode ? <EyeOff size={14} /> : <Monitor size={14} />}
            <span>{previewMode ? 'إخفاء المعاينة' : 'معاينة'}</span>
          </button>
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#C6A77B] border border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#171717] transition-colors"
          >
            <ExternalLink size={14} />
            <span>زيارة المتجر</span>
          </Link>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90"
            style={{ background: '#C6A77B' }}
          >
            <Save size={14} />
            <span>حفظ</span>
          </button>
        </div>
      </div>

      <div className="flex gap-0" style={{ height: 'calc(100vh - 200px)' }}>
        {/* Section list */}
        <div
          className="w-64 shrink-0 overflow-y-auto p-4"
          style={{ background: '#1E1E1E', border: '1px solid #333333', borderRadius: '8px 0 0 8px' }}
        >
          <h3 className="text-xs font-semibold text-[#6B6560] uppercase tracking-wider mb-3 px-2">الأقسام</h3>
          {sectionList.map((section) => (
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
              <button
                onClick={(e) => { e.stopPropagation(); toggleVisibility(section.id); }}
                className={`w-6 h-6 flex items-center justify-center rounded ${section.visible ? 'text-[#C6A77B]' : 'text-[#6B6560]'}`}
              >
                {section.visible ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
          ))}
        </div>

        {/* Settings panel */}
        <div
          className="w-80 shrink-0 overflow-y-auto p-5"
          style={{ background: '#171717', borderTop: '1px solid #333333', borderBottom: '1px solid #333333' }}
        >
          <h3 className="text-white font-semibold mb-5">
            إعدادات: {sectionList.find((s) => s.id === selectedSection)?.name}
          </h3>
          {selectedSection === 'hero' && (
            <div className="space-y-5">
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">الصورة</label>
                <div className="border border-dashed rounded-lg p-4 text-center" style={{ borderColor: '#333333' }}>
                  <img src="/assets/hero-main.jpg" alt="" className="w-full h-24 object-cover rounded mb-2" />
                  <span className="text-xs text-[#C6A77B] cursor-pointer">تغيير الصورة</span>
                </div>
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">العنوان</label>
                <input
                  type="text"
                  defaultValue="اكتشفي أناقة لا تُضاهى"
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">النص الفرعي</label>
                <textarea
                  rows={3}
                  defaultValue="مجوهرات وإكسسوارات فاخرة..."
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">نص الزر</label>
                <input
                  type="text"
                  defaultValue="تسوقي الآن"
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">رابط الزر</label>
                <input
                  type="text"
                  defaultValue="/shop"
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#1E1E1E', border: '1px solid #333333' }}
                />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">لون الزر</label>
                <div className="flex items-center gap-2">
                  <input type="color" defaultValue="#C6A77B" className="w-10 h-10 rounded cursor-pointer" />
                  <span className="text-xs text-[#9B938A] font-mono">#C6A77B</span>
                </div>
              </div>
              <div>
                <label className="text-xs text-[#9B938A] font-medium block mb-1.5">محاذاة النص</label>
                <div className="flex gap-2">
                  {['يمين', 'وسط', 'يسار'].map((a) => (
                    <label key={a} className="flex items-center gap-1 text-sm text-[#9B938A]">
                      <input type="radio" name="align" className="accent-[#C6A77B]" />
                      {a}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
          {selectedSection !== 'hero' && (
            <p className="text-sm text-[#6B6560]">إعدادات هذا القسم قيد التطوير</p>
          )}
        </div>

        {/* Preview */}
        <div
          className="flex-1 rounded-lg overflow-hidden"
          style={{ background: '#FAF8F6', border: '1px solid #333333', borderRadius: '0 8px 8px 0' }}
        >
          {previewMode ? (
            <iframe src="/" className="w-full h-full" title="Preview" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <Monitor size={48} className="text-[#6B6560] mx-auto mb-3" />
                <p className="text-[#9B938A]">انقري على &quot;معاينة&quot; لرؤية التغييرات</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
