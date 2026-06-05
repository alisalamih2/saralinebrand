import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useCatalogStore } from '@/stores/useCatalogStore';

const sortOptions = [
  { value: 'new', label: 'الأحدث' },
  { value: 'bestseller', label: 'الأكثر مبيعاً' },
  { value: 'price-asc', label: 'السعر: من الأقل' },
  { value: 'price-desc', label: 'السعر: من الأعلى' },
  { value: 'name', label: 'الأبجدي' },
];

export default function Shop() {
  const products = useCatalogStore((s) => s.products);
  const categories = useCatalogStore((s) => s.categories);
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const categoryFilter = searchParams.get('category') || '';
  const subcategoryFilter = searchParams.get('subcategory') || '';
  const sortBy = searchParams.get('sort') || 'new';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (categoryFilter) {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // Subcategory filter
    if (subcategoryFilter) {
      result = result.filter((p) => p.subcategory === subcategoryFilter);
    }

    // Price filter
    result = result.filter(
      (p) => (p.salePrice ?? p.price) >= priceRange[0] && (p.salePrice ?? p.price) <= priceRange[1]
    );

    // Stock filter
    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    // Sort
    switch (sortBy) {
      case 'new':
        result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        break;
      case 'bestseller':
        result.sort((a, b) => (a.isBestSeller === b.isBestSeller ? 0 : a.isBestSeller ? -1 : 1));
        break;
      case 'price-asc':
        result.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [categoryFilter, subcategoryFilter, sortBy, priceRange, inStockOnly, products]);

  const activeCategory = categories.find((c) => c.slug === categoryFilter);
  const activeSubcategory = activeCategory?.subcategories?.find((s) => s.slug === subcategoryFilter);

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      {/* Banner */}
      <div className="bg-[#E7D7C9] h-48 md:h-60 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C6A77B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
          <h1
            className="font-display font-medium text-[#171717] relative z-10"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}
          >
            تسوقي
          </h1>
          <div className="flex items-center gap-2 text-sm text-[#9B938A] mt-2 relative z-10">
            <Link to="/" className="hover:text-[#C6A77B]">الرئيسية</Link>
            <span>/</span>
            <span className="text-[#171717]">تسوق</span>
            {activeCategory && (
              <>
                <span>/</span>
                <span
                  className={`cursor-pointer hover:text-[#C6A77B] ${!activeSubcategory ? 'text-[#171717]' : 'text-[#9B938A]'}`}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.delete('subcategory');
                    setSearchParams(params);
                  }}
                >{activeCategory.name}</span>
              </>
            )}
            {activeSubcategory && (
              <>
                <span>/</span>
                <span className="text-[#171717]">{activeSubcategory.name}</span>
              </>
            )}
          </div>
      </div>

      <div className="container-saraline py-8">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F0EBE6]">
          <p className="text-sm text-[#9B938A]">
            عرض {filteredProducts.length} منتج
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#F0EBE6] rounded-lg text-sm hover:border-[#C6A77B] transition-colors"
            >
              <SlidersHorizontal size={16} />
              تصفية
            </button>
            <select
              value={sortBy}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams);
                params.set('sort', e.target.value);
                setSearchParams(params);
              }}
              className="px-3 py-2 border border-[#F0EBE6] rounded-lg text-sm bg-white outline-none focus:border-[#C6A77B]"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0`}>
            <div className="bg-white rounded-xl border border-[#F0EBE6] p-5 lg:sticky lg:top-24">
              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold text-[#171717] mb-3">الفئة</h4>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm cursor-pointer py-1">
                    <input
                      type="radio"
                      name="category"
                      checked={!categoryFilter}
                      onChange={() => {
                        const params = new URLSearchParams(searchParams);
                        params.delete('category');
                        params.delete('subcategory');
                        setSearchParams(params);
                      }}
                      className="accent-[#C6A77B]"
                    />
                    <span className="font-medium">الكل</span>
                  </label>
                  {categories.map((cat) => (
                    <div key={cat.id}>
                      <label className="flex items-center gap-2 text-sm cursor-pointer py-1">
                        <input
                          type="radio"
                          name="category"
                          checked={categoryFilter === cat.slug}
                          onChange={() => {
                            const params = new URLSearchParams(searchParams);
                            params.set('category', cat.slug);
                            params.delete('subcategory');
                            setSearchParams(params);
                          }}
                          className="accent-[#C6A77B]"
                        />
                        <span className={categoryFilter === cat.slug ? 'font-semibold text-[#171717]' : ''}>{cat.name}</span>
                        <span className="text-[#9B938A] text-xs mr-auto">({cat.productCount})</span>
                      </label>
                      {/* Subcategories */}
                      {categoryFilter === cat.slug && cat.subcategories && cat.subcategories.length > 0 && (
                        <div className="mr-5 mt-1 space-y-1 border-r-2 pr-3" style={{ borderColor: '#F0EBE6' }}>
                          <label className="flex items-center gap-2 text-xs cursor-pointer py-0.5">
                            <input
                              type="radio"
                              name="subcategory"
                              checked={!subcategoryFilter}
                              onChange={() => {
                                const params = new URLSearchParams(searchParams);
                                params.delete('subcategory');
                                setSearchParams(params);
                              }}
                              className="accent-[#C6A77B]"
                            />
                            <span className="text-[#9B938A]">الكل</span>
                          </label>
                          {cat.subcategories.map((sub) => (
                            <label key={sub.id} className="flex items-center gap-2 text-xs cursor-pointer py-0.5">
                              <input
                                type="radio"
                                name="subcategory"
                                checked={subcategoryFilter === sub.slug}
                                onChange={() => {
                                  const params = new URLSearchParams(searchParams);
                                  params.set('subcategory', sub.slug);
                                  setSearchParams(params);
                                }}
                                className="accent-[#C6A77B]"
                              />
                              <span className={subcategoryFilter === sub.slug ? 'text-[#C6A77B] font-medium' : 'text-[#6B6560]'}>{sub.name}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="mb-6 pt-4 border-t border-[#F0EBE6]">
                <h4 className="font-semibold text-[#171717] mb-3">السعر</h4>
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-20 px-2 py-1.5 border border-[#F0EBE6] rounded text-sm text-center"
                  />
                  <span className="text-[#9B938A]">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-20 px-2 py-1.5 border border-[#F0EBE6] rounded text-sm text-center"
                  />
                  <span className="text-[#9B938A] text-sm">₪</span>
                </div>
              </div>

              {/* Availability */}
              <div className="pt-4 border-t border-[#F0EBE6]">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setInStockOnly(!inStockOnly)}
                    className={`w-11 h-[22px] rounded-full relative transition-colors cursor-pointer ${
                      inStockOnly ? 'bg-[#C6A77B]' : 'bg-[#F0EBE6]'
                    }`}
                  >
                    <div
                      className={`absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow transition-transform ${
                        inStockOnly ? 'left-[21px]' : 'left-[2px]'
                      }`}
                    />
                  </div>
                  <span className="text-sm">متوفر فقط</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#F0EBE6]">
                  <X size={28} className="text-[#9B938A]" />
                </div>
                <h3 className="font-display text-xl text-[#9B938A]">لا توجد منتجات مطابقة</h3>
                <p className="text-sm text-[#9B938A] mt-2">جربي تغيير معايير البحث</p>
                <button
                  onClick={() => {
                    setSearchParams({});
                    setPriceRange([0, 1000]);
                    setInStockOnly(false);
                  }}
                  className="btn-secondary mt-4"
                >
                  مسح التصفية
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
