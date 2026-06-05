import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useWishlistStore } from '@/stores/useWishlistStore';
import { products } from '@/data/products';

export default function Wishlist() {
  const { items } = useWishlistStore();
  const wishlistProducts = products.filter((p) => items.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F6] pt-[72px] flex items-center justify-center">
        <div className="text-center py-20">
          <Heart size={64} className="text-[#E7D7C9] mx-auto mb-4" />
          <h1 className="font-display text-3xl text-[#9B938A]">لا توجد منتجات في المفضلة</h1>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">تصفحي المنتجات</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-10">
        <h1 className="font-display text-3xl font-medium text-[#171717] text-center">المفضلة</h1>
        <p className="text-center text-[#9B938A] mt-2">المنتجات التي أضفتِها للمفضلة</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-8">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
