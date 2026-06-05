import { useState } from 'react';
import { Search, Upload, Folder, Image, FolderPlus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '@/stores/useCatalogStore';

export default function AdminMedia() {
  const { media, folders, addMediaItem, deleteMediaItem, addFolder } = useCatalogStore();
  const [activeFolder, setActiveFolder] = useState('كل الوسائط');
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const filtered = media.filter((m) => {
    const matchFolder = activeFolder === 'كل الوسائط' || m.folder === activeFolder;
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  const handleUploadSimulate = () => {
    const mockFiles = [
      { name: 'earring-pearl.jpg', url: '/assets/product-6.jpg' },
      { name: 'bangle-gold.jpg', url: '/assets/product-7.jpg' },
      { name: 'wallet-pink.jpg', url: '/assets/product-8.jpg' },
      { name: 'layered-neck.jpg', url: '/assets/insta-1.jpg' },
      { name: 'mug-pink.jpg', url: '/assets/product-5.jpg' },
    ];
    const picked = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    const folderToPut = activeFolder === 'كل الوسائط' ? 'منتجات' : activeFolder;
    const sizeStr = `${Math.floor(60 + Math.random() * 200)}KB`;

    addMediaItem({
      name: `${Date.now().toString().slice(-4)}-${picked.name}`,
      folder: folderToPut,
      size: sizeStr,
      url: picked.url,
    });
    
    setShowUpload(false);
  };

  const handleAddFolderPrompt = () => {
    const folderInput = prompt('أدخلي اسم المجلد الجديد:');
    if (folderInput && folderInput.trim()) {
      addFolder(folderInput.trim());
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('هل أنتِ متأكدة من حذف هذه الصورة من مكتبة الوسائط؟')) {
      deleteMediaItem(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">مكتبة الوسائط</h1>
        <button onClick={() => setShowUpload(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>
          <Upload size={16} /> رفع صور جديدة
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث عن ملف بـ الاسم..."
            className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#1E1E1E', border: '1px solid #333333' }} />
        </div>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Folders sidebar */}
        <div className="w-full lg:w-48 shrink-0 space-y-1">
          {folders.map((f) => (
            <button key={f} onClick={() => setActiveFolder(f)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-right cursor-pointer ${
                activeFolder === f ? 'text-[#C6A77B] bg-[rgba(198,167,123,0.1)] font-medium' : 'text-[#9B938A] hover:bg-[#2A2A2A]'
              }`}>
              <Folder size={16} />
              {f}
              <span className="mr-auto text-xs text-[#6B6560]">
                {f === 'كل الوسائط' ? media.length : media.filter((m) => m.folder === f).length}
              </span>
            </button>
          ))}
          <button onClick={handleAddFolderPrompt} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#6B6560] hover:bg-[#2A2A2A] transition-colors text-right mt-2 cursor-pointer">
            <FolderPlus size={16} /> إضافة مجلد جديد
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map((item) => (
              <div key={item.id} className="group relative rounded-lg overflow-hidden aspect-square border border-[#333333]" style={{ background: '#1E1E1E' }}>
                <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                
                {/* Details Overlay */}
                <div className="absolute top-1 left-1 bg-black/70 px-1.5 py-0.5 rounded text-[10px] text-white">
                  {item.size}
                </div>

                {/* Hover controls */}
                <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center text-xs text-white">
                  <p className="font-medium truncate w-full mb-1">{item.name}</p>
                  <p className="text-[#9B938A] text-[10px] mb-3">{item.folder}</p>
                  <button onClick={() => handleDelete(item.id)} className="w-8 h-8 rounded-full bg-red-500/20 hover:bg-red-500/50 text-red-400 flex items-center justify-center cursor-pointer transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Image size={48} className="text-[#6B6560] mx-auto mb-3" />
              <p className="text-[#9B938A]">لا توجد صور مطابقة لمجالك الحالي</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowUpload(false)} />
          <div className="relative w-full max-w-lg rounded-xl p-8 text-center" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <div onClick={handleUploadSimulate} className="border-2 border-dashed rounded-xl p-12 cursor-pointer hover:border-[#C6A77B] transition-colors" style={{ borderColor: '#333333' }}>
              <Upload size={40} className="text-[#C6A77B] mx-auto mb-4 animate-bounce" />
              <p className="text-white font-medium">اسحبي الملفات هنا</p>
              <p className="text-sm text-[#C6A77B] mt-1">أو انقري لمحاكاة اختيار ورفع صورة سريعة</p>
              <p className="text-xs text-[#6B6560] mt-2">JPG, PNG, WEBP - حتى 5MB</p>
            </div>
            <button onClick={() => setShowUpload(false)} className="mt-6 px-6 py-2 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B] cursor-pointer" style={{ borderColor: '#333333' }}>إلغاء</button>
          </div>
        </div>
      )}
    </div>
  );
}
