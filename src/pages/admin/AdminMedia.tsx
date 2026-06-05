import { useState } from 'react';
import { Search, Upload, Folder, Image, FolderPlus } from 'lucide-react';

const mediaItems = [
  { id: 1, name: 'hero-main.jpg', folder: 'الرئيسية', size: '245KB', url: '/assets/hero-main.jpg' },
  { id: 2, name: 'category-acc.jpg', folder: 'فئات', size: '189KB', url: '/assets/category-accessories.jpg' },
  { id: 3, name: 'product-1.jpg', folder: 'منتجات', size: '156KB', url: '/assets/product-1.jpg' },
  { id: 4, name: 'product-2.jpg', folder: 'منتجات', size: '178KB', url: '/assets/product-2.jpg' },
  { id: 5, name: 'collection-banner.jpg', folder: 'بانرات', size: '420KB', url: '/assets/collection-banner.jpg' },
  { id: 6, name: 'gifting.jpg', folder: 'الرئيسية', size: '312KB', url: '/assets/gifting-lifestyle.jpg' },
  { id: 7, name: 'insta-1.jpg', folder: 'سوشيال', size: '98KB', url: '/assets/insta-1.jpg' },
  { id: 8, name: 'insta-2.jpg', folder: 'سوشيال', size: '102KB', url: '/assets/insta-2.jpg' },
  { id: 9, name: 'blog-1.jpg', folder: 'مدونة', size: '234KB', url: '/assets/blog-fashion.jpg' },
  { id: 10, name: 'logo.png', folder: 'شعار', size: '45KB', url: '/assets/product-placeholder.jpg' },
];

const folders = ['كل الوسائط', 'منتجات', 'فئات', 'بانرات', 'شعار', 'مدونة', 'سوشيال'];

export default function AdminMedia() {
  const [activeFolder, setActiveFolder] = useState('كل الوسائط');
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const filtered = mediaItems.filter((m) => {
    const matchFolder = activeFolder === 'كل الوسائط' || m.folder === activeFolder;
    const matchSearch = !search || m.name.includes(search);
    return matchFolder && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">مكتبة الوسائط</h1>
        <button onClick={() => setShowUpload(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90" style={{ background: '#C6A77B' }}>
          <Upload size={16} /> رفع
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث..."
            className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#1E1E1E', border: '1px solid #333333' }} />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Folders sidebar */}
        <div className="w-48 shrink-0 space-y-1">
          {folders.map((f) => (
            <button key={f} onClick={() => setActiveFolder(f)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-right ${
                activeFolder === f ? 'text-[#C6A77B] bg-[rgba(198,167,123,0.1)] font-medium' : 'text-[#9B938A] hover:bg-[#2A2A2A]'
              }`}>
              <Folder size={16} />
              {f}
              <span className="mr-auto text-xs text-[#6B6560]">{f === 'كل الوسائط' ? mediaItems.length : mediaItems.filter((m) => m.folder === f).length}</span>
            </button>
          ))}
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#6B6560] hover:bg-[#2A2A2A] transition-colors text-right mt-2">
            <FolderPlus size={16} /> إضافة مجلد
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map((item) => (
              <div key={item.id} className="group relative rounded-lg overflow-hidden aspect-square cursor-pointer" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
                <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/40"><Image size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Image size={48} className="text-[#6B6560] mx-auto mb-3" />
              <p className="text-[#9B938A]">لا توجد صور في هذا المجلد</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowUpload(false)} />
          <div className="relative w-full max-w-lg rounded-xl p-8 text-center" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <div className="border-2 border-dashed rounded-xl p-12" style={{ borderColor: '#333333' }}>
              <Upload size={40} className="text-[#C6A77B] mx-auto mb-4" />
              <p className="text-white font-medium">اسحبي الملفات هنا</p>
              <p className="text-sm text-[#6B6560] mt-1">أو انقري لاختيار الملفات</p>
              <p className="text-xs text-[#6B6560] mt-2">JPG, PNG, WEBP - حتى 5MB</p>
            </div>
            <button onClick={() => setShowUpload(false)} className="mt-6 px-6 py-2 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B]" style={{ borderColor: '#333333' }}>إلغاء</button>
          </div>
        </div>
      )}
    </div>
  );
}
