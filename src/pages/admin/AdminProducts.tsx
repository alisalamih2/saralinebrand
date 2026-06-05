import { useState } from 'react';
import { Search, Plus, Pencil, Copy, Trash2, Grid3x3, List } from 'lucide-react';
import { useCatalogStore } from '@/stores/useCatalogStore';
import type { Product } from '@/data/products';

const stockStyles = (stock: number) => {
  if (stock > 10) return 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]';
  if (stock > 0) return 'bg-[rgba(198,167,123,0.15)] text-[#C6A77B]';
  return 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]';
};
const stockLabel = (stock: number) => stock > 10 ? 'متوفر' : stock > 0 ? 'منخفض' : 'نفذ';

export default function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useCatalogStore();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formSalePrice, setFormSalePrice] = useState<number | null>(null);
  const [formStock, setFormStock] = useState(10);
  const [formCategory, setFormCategory] = useState('');
  const [formSubcategory, setFormSubcategory] = useState('');
  const [formDescription, setFormDescription] = useState('');

  const selectedCategoryObj = categories.find((c) => c.slug === formCategory);
  const availableSubcategories = selectedCategoryObj?.subcategories || [];

  const filtered = products.filter((p) => {
    const matchSearch = !filter || p.name.includes(filter) || p.sku.includes(filter);
    const matchCat = !catFilter || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const handleDelete = (id: string) => {
    if (confirm('هل أنتِ متأكدة من حذف هذا المنتج؟')) {
      deleteProduct(id);
    }
  };

  const handleDuplicate = (product: Product) => {
    const newSlug = `${product.slug}-copy-${Math.floor(Math.random() * 1000)}`;
    const newProduct: Omit<Product, 'id'> = {
      ...product,
      name: `${product.name} (نسخة)`,
      slug: newSlug,
      sku: `${product.sku}-CP`,
    };
    addProduct(newProduct);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormName('');
    setFormSku(`SL-${Date.now().toString().slice(-6)}`);
    setFormPrice(100);
    setFormSalePrice(null);
    setFormStock(20);
    const firstCat = categories[0];
    setFormCategory(firstCat?.slug || 'accessories');
    setFormSubcategory(firstCat?.subcategories?.[0]?.slug || '');
    setFormDescription('وصف منتج جديد راقي ومصنوع بعناية فائقة ليلائم إطلالتك الفاخرة.');
    setShowModal(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormSku(p.sku);
    setFormPrice(p.price);
    setFormSalePrice(p.salePrice);
    setFormStock(p.stock);
    setFormCategory(p.category);
    setFormSubcategory(p.subcategory || '');
    setFormDescription(p.description);
    setShowModal(true);
  };

  const handleSaveProduct = () => {
    if (!formName.trim()) {
      alert('الرجاء إدخال اسم المنتج.');
      return;
    }
    if (formPrice <= 0) {
      alert('الرجاء إدخال سعر صحيح للمنتج.');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: formName,
        sku: formSku,
        price: Number(formPrice),
        salePrice: formSalePrice ? Number(formSalePrice) : null,
        stock: Number(formStock),
        category: formCategory,
        subcategory: formSubcategory,
        description: formDescription,
      });
    } else {
      addProduct({
        name: formName,
        slug: formName.toLowerCase().replace(/\s+/g, '-'),
        category: formCategory || 'accessories',
        subcategory: formSubcategory,
        price: Number(formPrice),
        salePrice: formSalePrice ? Number(formSalePrice) : null,
        image: '/assets/product-placeholder.jpg',
        images: ['/assets/product-placeholder.jpg'],
        description: formDescription,
        shortDescription: formName,
        sku: formSku,
        stock: Number(formStock),
        rating: 5,
        reviewCount: 0,
        isNew: true,
        isBestSeller: false,
        isFeatured: false,
      });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">المنتجات</h1>
        <button onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>
          <Plus size={16} /> إضافة منتج
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-lg p-4 flex flex-wrap gap-3" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
          <input type="text" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="بحث..."
            className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none" style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}>
          <option value="">كل الفئات</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid #333333' }}>
          <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#6B6560] hover:text-white'}`}><Grid3x3 size={16} /></button>
          <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-[#C6A77B] text-[#171717]' : 'text-[#6B6560] hover:text-white'}`}><List size={16} /></button>
        </div>
      </div>

      {/* Grid view */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <div key={product.id} className="group rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={product.image || '/assets/product-placeholder.jpg'} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-2 flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                  <button onClick={() => handleOpenEdit(product)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 cursor-pointer"><Pencil size={14} /></button>
                  <button onClick={() => handleDuplicate(product)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 cursor-pointer"><Copy size={14} /></button>
                  <button onClick={() => handleDelete(product.id)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-red-500/60 cursor-pointer"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-[#6B6560] truncate">{product.sku}</p>
                <p className="text-sm text-white font-medium truncate mt-0.5">{product.name}</p>
                <p className="text-sm text-white font-semibold mt-1">{product.salePrice ?? product.price}₪</p>
                <span className={`text-xs px-2 py-0.5 rounded-full mt-2 inline-block ${stockStyles(product.stock)}`}>{stockLabel(product.stock)}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List view */
        <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          <table className="w-full">
            <thead><tr style={{ background: '#171717' }}>
              {['', 'المنتج', 'الفئة', 'السعر', 'المخزن', 'إجراءات'].map((h) => (
                <th key={h} className="text-right px-4 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#2A2A2A] transition-colors" style={{ borderBottom: '1px solid #333333' }}>
                  <td className="px-4 py-3"><img src={p.image || '/assets/product-placeholder.jpg'} alt={p.name} className="w-10 h-12 object-cover rounded" /></td>
                  <td className="px-4 py-3"><p className="text-sm text-white">{p.name}</p><p className="text-xs text-[#6B6560]">{p.sku}</p></td>
                  <td className="px-4 py-3 text-sm text-[#9B938A]">{categories.find(c => c.slug === p.category)?.name || p.category}</td>
                  <td className="px-4 py-3 text-sm text-white font-medium">{p.salePrice ?? p.price}₪</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${stockStyles(p.stock)}`}>{stockLabel(p.stock)}</span></td>
                  <td className="px-4 py-3"><div className="flex gap-1">
                    <button onClick={() => handleOpenEdit(p)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#6B6560] hover:text-[#C6A77B] cursor-pointer"><Pencil size={13} /></button>
                    <button onClick={() => handleDuplicate(p)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#6B6560] cursor-pointer"><Copy size={13} /></button>
                    <button onClick={() => handleDelete(p.id)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.1)] text-[#6B6560] hover:text-[#EF5350] cursor-pointer"><Trash2 size={13} /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl p-6" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <h2 className="text-white font-semibold text-lg mb-6 pb-4" style={{ borderBottom: '1px solid #333333' }}>
              {editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">اسم المنتج *</label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">SKU</label>
                <input type="text" value={formSku} onChange={(e) => setFormSku(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">السعر *</label>
                <input type="number" value={formPrice} onChange={(e) => setFormPrice(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">سعر التخفيض</label>
                <input type="number" value={formSalePrice || ''} onChange={(e) => setFormSalePrice(e.target.value ? Number(e.target.value) : null)} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">الكمية</label>
                <input type="number" value={formStock} onChange={(e) => setFormStock(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div>
                <label className="text-xs text-[#9B938A] block mb-1">الفئة</label>
                <select
                  value={formCategory}
                  onChange={(e) => {
                    const cat = categories.find((c) => c.slug === e.target.value);
                    setFormCategory(e.target.value);
                    setFormSubcategory(cat?.subcategories?.[0]?.slug || '');
                  }}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                  style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}
                >
                  {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                </select>
              </div>
              {availableSubcategories.length > 0 && (
                <div>
                  <label className="text-xs text-[#9B938A] block mb-1">القسم الفرعي</label>
                  <select
                    value={formSubcategory}
                    onChange={(e) => setFormSubcategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                    style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}
                  >
                    <option value="">-- بدون قسم فرعي --</option>
                    {availableSubcategories.map((sub) => (
                      <option key={sub.id} value={sub.slug}>{sub.name}</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="md:col-span-2">
                <label className="text-xs text-[#9B938A] block mb-1">الوصف</label>
                <textarea rows={3} value={formDescription} onChange={(e) => setFormDescription(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: '#171717', border: '1px solid #333333' }} />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs text-[#9B938A] block mb-1">الصورة</label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center" style={{ borderColor: '#333333' }}>
                  <p className="text-sm text-[#6B6560]">اسحبي الصور هنا أو انقري للتحميل</p>
                  <p className="text-xs text-[#6B6560] mt-1">JPG, PNG, WEBP - حتى 5MB</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4" style={{ borderTop: '1px solid #333333' }}>
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-lg text-sm text-[#9B938A] border hover:border-[#C6A77B] transition-colors cursor-pointer" style={{ borderColor: '#333333' }}>إلغاء</button>
              <button onClick={handleSaveProduct} className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#171717] hover:opacity-90 cursor-pointer" style={{ background: '#C6A77B' }}>
                {editingProduct ? 'حفظ التغييرات' : 'نشر المنتج'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
