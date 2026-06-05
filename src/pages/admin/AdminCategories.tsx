import { useState } from 'react';
import { GripVertical, Plus, Pencil, Trash2, ChevronDown, ChevronLeft } from 'lucide-react';
import { categories as allCategories, type Category } from '@/data/products';

export default function AdminCategories() {
  const [cats, setCats] = useState(allCategories);
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ c1: true, c2: true, c3: true, c4: true, c5: true });
  const [showModal, setShowModal] = useState(false);

  const toggleExpand = (id: string) => setExpanded({ ...expanded, [id]: !expanded[id] });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">الفئات</h1>
        <button onClick={() => { setSelectedCat(null); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90" style={{ background: '#C6A77B' }}>
          <Plus size={16} /> إضافة فئة
        </button>
      </div>

      <div className="flex gap-6">
        {/* Category Tree */}
        <div className="flex-1 rounded-lg p-5" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          {cats.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-2 py-2 group cursor-pointer" onClick={() => setSelectedCat(cat)}>
                <GripVertical size={16} className="text-[#6B6560] cursor-grab" />
                <button onClick={(e) => { e.stopPropagation(); toggleExpand(cat.id); }} className="w-6 h-6 flex items-center justify-center">
                  {cat.subcategories.length > 0 ? (expanded[cat.id] ? <ChevronDown size={14} className="text-[#6B6560]" /> : <ChevronLeft size={14} className="text-[#6B6560]" />) : <span className="w-3" />}
                </button>
                <img src={cat.image} alt={cat.name} className="w-10 h-10 object-cover rounded" />
                <span className="text-sm text-white font-medium flex-1">{cat.name}</span>
                <span className="text-xs text-[#6B6560] bg-[rgba(107,101,96,0.1)] px-2 py-0.5 rounded-full">{cat.productCount}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); setSelectedCat(cat); setShowModal(true); }} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#6B6560] hover:text-[#C6A77B]"><Pencil size={13} /></button>
                  <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.1)] text-[#6B6560] hover:text-[#EF5350]"><Trash2 size={13} /></button>
                </div>
              </div>
              {expanded[cat.id] && cat.subcategories.map((sub) => (
                <div key={sub.id} className="flex items-center gap-2 py-1.5 mr-10 cursor-pointer hover:bg-[#2A2A2A] rounded-lg px-2 transition-colors" onClick={() => {}}>
                  <GripVertical size={14} className="text-[#6B6560] cursor-grab" />
                  <span className="text-sm text-[#9B938A]">{sub.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Edit Panel */}
        {selectedCat && (
          <div className="w-80 rounded-lg p-5 shrink-0" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <h3 className="text-white font-semibold mb-4">تعديل الفئة</h3>
            <div className="space-y-4">
              <div><label className="text-xs text-[#9B938A] block mb-1">اسم الفئة</label>
                <input type="text" defaultValue={selectedCat.name} className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div><label className="text-xs text-[#9B938A] block mb-1">الوصف</label>
                <textarea rows={2} defaultValue={selectedCat.description} className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none resize-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div><label className="text-xs text-[#9B938A] block mb-1">صورة الفئة</label>
                <div className="border-2 border-dashed rounded-lg p-4 text-center" style={{ borderColor: '#333333' }}>
                  <img src={selectedCat.image} alt="" className="w-20 h-20 object-cover rounded mx-auto mb-2" />
                  <span className="text-xs text-[#C6A77B] cursor-pointer">تغيير</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-11 h-[22px] rounded-full bg-[#C6A77B] relative cursor-pointer">
                  <div className="absolute top-[2px] left-[21px] w-[18px] h-[18px] rounded-full bg-white shadow" />
                </div>
                <span className="text-sm text-[#9B938A]">ظاهر</span>
              </div>
              <button className="w-full py-2.5 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90" style={{ background: '#C6A77B' }}>حفظ التغييرات</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
