import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCartStore } from '@/stores/useCartStore';
import { useWishlistStore } from '@/stores/useWishlistStore';
import { useUIStore } from '@/stores/useUIStore';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export default function ProductCard({ product, showQuickAdd = true }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const addToast = useUIStore((s) => s.addToast);
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      salePrice: product.salePrice,
      image: product.image,
    });
    addToast('تمت الإضافة للسلة', 'success');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
    addToast(inWishlist ? 'تم الإزالة من المفضلة' : 'تمت الإضافة للمفضلة', 'success');
  };

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-[0_2px_12px_rgba(23,23,23,0.06)] hover:shadow-[0_8px_32px_rgba(23,23,23,0.1)] hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <Link to={`/product/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Sale badge */}
        {product.salePrice && (
          <span className="absolute top-3 right-3 bg-[#C6A77B] text-white text-xs font-medium px-3 py-1 rounded-full">
            وفر {Math.round((1 - product.salePrice / product.price) * 100)}%
          </span>
        )}
        {/* New badge */}
        {product.isNew && !product.salePrice && (
          <span className="absolute top-3 right-3 bg-[#171717] text-white text-xs font-medium px-3 py-1 rounded-full">
            جديد
          </span>
        )}
        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
            inWishlist
              ? 'bg-[#C6A77B] text-white'
              : 'bg-white text-[#171717] hover:bg-[#F6E1E7]'
          }`}
        >
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>
        {/* Quick add overlay */}
        {showQuickAdd && (
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-0 left-0 right-0 bg-[#C6A77B] text-white py-3 text-sm font-medium flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
          >
            <ShoppingBag size={16} />
            أضف للسلة
          </button>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-[#9B938A] uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-[#171717] hover:text-[#C6A77B] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base font-semibold text-[#171717]">
            {product.salePrice ?? product.price}₪
          </span>
          {product.salePrice && (
            <span className="text-sm text-[#9B938A] line-through">
              {product.price}₪
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
