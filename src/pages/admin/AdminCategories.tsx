import { useState } from 'react';
import { GripVertical, Plus, Pencil, Trash2, ChevronDown, ChevronLeft, Tag, X } from 'lucide-react';
import { useCatalogStore } from '@/stores/useCatalogStore';
import type { Category } from '@/data/products';

export default function AdminCategories() {
  const { categories: cats, addCategory, updateCategory, deleteCategory } = useCatalogStore();

  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ c1: true, c2: true, c3: true, c4: true, c5: true });

  // Form states
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('/assets/category-accessories.jpg');
  const [isVisible, setIsVisible] = useState(true);

  // Subcategory states
  const [formSubcategories, setFormSubcategories] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [newSubName, setNewSubName] = useState('');
  const [editingSubId, setEditingSubId] = useState<string | null>(null);
  const [editingSubName, setEditingSubName] = useState('');

  const toggleExpand = (id: string) => setExpanded({ ...expanded, [id]: !expanded[id] });

  const handleOpenAdd = () => {
    setSelectedCat(null);
    setIsAddingNew(true);
    setFormName('');
    setFormDescription('');
    setFormImage('/assets/category-accessories.jpg');
    setIsVisible(true);
    setFormSubcategories([]);
    setNewSubName('');
    setEditingSubId(null);
  };

  const handleOpenEdit = (cat: Category) => {
    setIsAddingNew(false);
    setSelectedCat(cat);
    setFormName(cat.name);
    setFormDescription(cat.description || '');
    setFormImage(cat.image);
    setIsVisible(true);
    setFormSubcategories(cat.subcategories ? [...cat.subcategories] : []);
    setNewSubName('');
    setEditingSubId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنتِ متأكدة من حذف هذه الفئة؟')) {
      deleteCategory(id);
      if (selectedCat?.id === id) {
        setSelectedCat(null);
        setIsAddingNew(false);
      }
    }
  };

  // Subcategory helpers
  const handleAddSubcategory = () => {
    const name = newSubName.trim();
    if (!name) return;
    const newSub = {
      id: `sub-${Date.now()}`,
      name,
      slug: name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\u0600-\u06FF-]/g, ''),
    };
    setFormSubcategories([...formSubcategories, newSub]);
    setNewSubName('');
  };

  const handleDeleteSubcategory = (id: string) => {
    setFormSubcategories(formSubcategories.filter((s) => s.id !== id));
  };

  const handleStartEditSub = (sub: { id: string; name: string; slug: string }) => {
    setEditingSubId(sub.id);
    setEditingSubName(sub.name);
  };

  const handleSaveEditSub = (id: string) => {
    const name = editingSubName.trim();
    if (!name) return;
    setFormSubcategories(
      formSubcategories.map((s) =>
        s.id === id
          ? {
              ...s,
              name,
              slug: name
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^\w\u0600-\u06FF-]/g, ''),
            }
          : s
      )
    );
    setEditingSubId(null);
    setEditingSubName('');
  };

  const handleSave = () => {
    if (!formName.trim()) {
      alert('الرجاء كتابة اسم الفئة.');
      return;
    }

    if (isAddingNew) {
      addCategory({
        name: formName,
        slug: formName.toLowerCase().replace(/\s+/g, '-'),
        description: formDescription,
        image: formImage,
        banner: formImage,
        subcategories: formSubcategories,
      });
      setIsAddingNew(false);
    } else if (selectedCat) {
      updateCategory(selectedCat.id, {
        name: formName,
        description: formDescription,
        image: formImage,
        banner: formImage,
        subcategories: formSubcategories,
      });
      setSelectedCat(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">الفئات</h1>
        <button onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>
          <Plus size={16} /> إضافة فئة
        </button>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Category Tree */}
        <div className="flex-1 rounded-lg p-5" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          {cats.length === 0 && (
            <p className="text-sm text-[#6B6560] text-center py-8">لا توجد فئات. أضف فئة جديدة.</p>
          )}
          {cats.map((cat) => (
            <div key={cat.id}>
              <div
                className="flex items-center gap-2 py-2 group cursor-pointer hover:bg-[#2A2A2A] px-2 rounded-lg"
                onClick={() => handleOpenEdit(cat)}
              >
                <GripVertical size={16} className="text-[#6B6560] cursor-grab" />
                <button
                  onClick={(e) => { e.stopPropagation(); toggleExpand(cat.id); }}
                  className="w-6 h-6 flex items-center justify-center cursor-pointer"
                >
                  {cat.subcategories && cat.subcategories.length > 0
                    ? (expanded[cat.id]
                      ? <ChevronDown size={14} className="text-[#6B6560]" />
                      : <ChevronLeft size={14} className="text-[#6B6560]" />)
                    : <span className="w-3" />}
                </button>
                <img src={cat.image || '/assets/category-accessories.jpg'} alt={cat.name} className="w-10 h-10 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-white font-medium block truncate">{cat.name}</span>
                  {cat.subcategories && cat.subcategories.length > 0 && (
                    <span className="text-xs text-[#6B6560]">{cat.subcategories.length} أقسام فرعية</span>
                  )}
                </div>
                <span className="text-xs text-[#9B938A] px-2 py-0.5 rounded-full shrink-0" style={{ background: 'rgba(198,167,123,0.1)' }}>
                  {cat.productCount} منتجات
                </span>
                <div className="flex gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); handleOpenEdit(cat); }} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#333333] text-[#6B6560] hover:text-[#C6A77B] cursor-pointer"><Pencil size={13} /></button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(cat.id); }} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.1)] text-[#6B6560] hover:text-[#EF5350] cursor-pointer"><Trash2 size={13} /></button>
                </div>
              </div>

              {/* Subcategories */}
              {expanded[cat.id] && cat.subcategories && cat.subcategories.map((sub) => (
                <div key={sub.id} className="flex items-center gap-2 py-1.5 mr-10 cursor-pointer hover:bg-[#2A2A2A] rounded-lg px-2 transition-colors">
                  <Tag size={12} className="text-[#C6A77B] shrink-0" />
                  <span className="text-sm text-[#9B938A] flex-1">{sub.name}</span>
                  <span className="text-xs text-[#6B6560] font-mono">{sub.slug}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Edit / Add Panel */}
        {(selectedCat || isAddingNew) && (
          <div className="w-full lg:w-96 rounded-lg p-5 shrink-0 h-fit" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">
                {isAddingNew ? 'إضافة فئة جديدة' : `تعديل: ${selectedCat?.name}`}
              </h3>
              <button
                onClick={() => { setSelectedCat(null); setIsAddingNew(false); }}
                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#333333] text-[#6B6560] cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Category Name */}
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">اسم الفئة *</label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>

              {/* Description */}
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">الوصف</label>
                <textarea rows={2} value={formDescription} onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none resize-none"
                  style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>

              {/* Image */}
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">رابط صورة الفئة</label>
                <input type="text" value={formImage} onChange={(e) => setFormImage(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
                  style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>

              {/* Preview */}
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">المعاينة</label>
                <img src={formImage} alt="" className="w-full h-28 object-cover rounded border border-[#333333]"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/category-accessories.jpg'; }} />
              </div>

              {/* ── Subcategories ── */}
              <div style={{ borderTop: '1px solid #333333', paddingTop: '16px' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Tag size={14} className="text-[#C6A77B]" />
                  <label className="text-sm text-white font-medium">الأقسام الفرعية</label>
                  <span className="text-xs text-[#6B6560] mr-auto">{formSubcategories.length} قسم</span>
                </div>

                {/* Existing subcategories */}
                <div className="space-y-1.5 mb-3 max-h-48 overflow-y-auto">
                  {formSubcategories.length === 0 && (
                    <p className="text-xs text-[#6B6560] text-center py-3">لا توجد أقسام فرعية بعد</p>
                  )}
                  {formSubcategories.map((sub) => (
                    <div key={sub.id} className="flex items-center gap-2 px-3 py-2 rounded-lg group"
                      style={{ background: '#171717', border: '1px solid #2A2A2A' }}>
                      {editingSubId === sub.id ? (
                        <>
                          <input
                            type="text"
                            value={editingSubName}
                            onChange={(e) => setEditingSubName(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') handleSaveEditSub(sub.id); if (e.key === 'Escape') setEditingSubId(null); }}
                            autoFocus
                            className="flex-1 bg-transparent text-sm text-white outline-none"
                          />
                          <button
                            onClick={() => handleSaveEditSub(sub.id)}
                            className="text-xs px-2 py-0.5 rounded text-[#171717] font-medium cursor-pointer"
                            style={{ background: '#C6A77B' }}
                          >
                            حفظ
                          </button>
                          <button onClick={() => setEditingSubId(null)} className="text-[#6B6560] hover:text-white cursor-pointer">
                            <X size={12} />
                          </button>
                        </>
                      ) : (
                        <>
                          <Tag size={12} className="text-[#C6A77B] shrink-0" />
                          <span className="text-sm text-white flex-1">{sub.name}</span>
                          <span className="text-xs text-[#6B6560] font-mono hidden group-hover:inline">{sub.slug}</span>
                          <button onClick={() => handleStartEditSub(sub)}
                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-[#2A2A2A] text-[#6B6560] hover:text-[#C6A77B] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <Pencil size={11} />
                          </button>
                          <button onClick={() => handleDeleteSubcategory(sub.id)}
                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-[rgba(239,83,80,0.15)] text-[#6B6560] hover:text-[#EF5350] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <Trash2 size={11} />
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add new subcategory */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSubName}
                    onChange={(e) => setNewSubName(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddSubcategory(); }}
                    placeholder="اسم القسم الفرعي..."
                    className="flex-1 px-3 py-2 rounded-lg text-sm text-white outline-none"
                    style={{ background: '#171717', border: '1px solid #333333' }}
                  />
                  <button
                    onClick={handleAddSubcategory}
                    disabled={!newSubName.trim()}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1"
                    style={{ background: '#C6A77B' }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Visibility toggle */}
              <div className="flex items-center gap-2">
                <div onClick={() => setIsVisible(!isVisible)}
                  className={`w-11 h-[22px] rounded-full relative cursor-pointer transition-colors ${isVisible ? 'bg-[#C6A77B]' : 'bg-[#333333]'}`}>
                  <div className={`absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow transition-all ${isVisible ? 'left-[21px]' : 'left-[2px]'}`} />
                </div>
                <span className="text-sm text-[#9B938A]">ظاهر في المتجر</span>
              </div>

              {/* Save button */}
              <button onClick={handleSave}
                className="w-full py-2.5 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer"
                style={{ background: '#C6A77B' }}>
                {isAddingNew ? 'إنشاء الفئة' : 'حفظ التغييرات'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
