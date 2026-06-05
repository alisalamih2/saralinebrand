import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useUIStore } from '@/stores/useUIStore';
import { useCatalogStore } from '@/stores/useCatalogStore';

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUIStore();
  const products = useCatalogStore((s) => s.products);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.length >= 2
    ? products.filter(
        (p) =>
          p.name.includes(query) ||
          p.category.includes(query) ||
          p.description.includes(query)
      )
    : [];

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSearchOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeSearch]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[rgba(250,248,246,0.97)] backdrop-blur-lg">
      <div className="container-saraline pt-8">
        {/* Close */}
        <button
          onClick={closeSearch}
          className="absolute top-6 left-6 w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors"
        >
          <X size={20} />
        </button>

        {/* Search input */}
        <div className="max-w-2xl mx-auto mt-[15vh]">
          <div className="relative">
            <Search size={24} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9B938A]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحثي عن منتج..."
              className="w-full bg-transparent border-b-2 border-[#E7D7C9] focus:border-[#C6A77B] py-4 pr-12 pl-4 text-xl font-display outline-none transition-colors placeholder:text-[#9B938A]"
            />
          </div>

          {/* Results */}
          {query.length >= 2 && (
            <div className="mt-8">
              {filtered.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[50vh] overflow-y-auto p-1">
                  {filtered.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-[60px] object-cover rounded-md shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#171717] truncate">
                          {product.name}
                        </p>
                        <p className="text-sm text-[#C6A77B] font-medium">
                          {product.salePrice ?? product.price}₪
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-center text-[#9B938A] py-8">
                  لا توجد نتائج لـ "{query}"
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
