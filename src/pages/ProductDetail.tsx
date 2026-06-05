import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Truck, RefreshCcw, Lock, Star, Minus, Plus } from 'lucide-react';
import { shippingRegions } from '@/data/products';
import { useCatalogStore } from '@/stores/useCatalogStore';
import { useCartStore } from '@/stores/useCartStore';
import { useWishlistStore } from '@/stores/useWishlistStore';
import { useUIStore } from '@/stores/useUIStore';
import ProductCard from '@/components/ProductCard';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const pList = useCatalogStore((s) => s.products);
  const product = pList.find((p) => p.slug === slug);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'shipping' | 'reviews'>('desc');

  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const addToast = useUIStore((s) => s.addToast);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F6] pt-[72px]">
        <div className="text-center">
          <h1 className="font-display text-2xl text-[#171717]">المنتج غير موجود</h1>
          <Link to="/shop" className="btn-primary mt-4 inline-flex">العودة للتسوق</Link>
        </div>
      </div>
    );
  }

  const related = pList
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        salePrice: product.salePrice,
        image: product.image,
      });
    }
    addToast('تمت الإضافة للسلة');
  };

  const handleWishlist = () => {
    toggleItem(product.id);
    addToast(inWishlist ? 'تم الإزالة من المفضلة' : 'تمت الإضافة للمفضلة');
  };

  const fullStars = Math.floor(product.rating);
  const hasHalf = product.rating % 1 >= 0.5;

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-[#9B938A] mb-6 flex-wrap">
          <Link to="/" className="hover:text-[#C6A77B]">الرئيسية</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#C6A77B]">تسوق</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#C6A77B]">{product.category}</Link>
          <span>/</span>
          <span className="text-[#171717] font-medium">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div className="w-full lg:w-[55%]">
            <div className="bg-white rounded-xl overflow-hidden aspect-[3/4] max-h-[600px]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-[45%]">
            <h1
              className="font-display font-medium text-[#171717]"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)', lineHeight: 1.2 }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < fullStars
                        ? 'text-[#C6A77B] fill-[#C6A77B]'
                        : i === fullStars && hasHalf
                        ? 'text-[#C6A77B] fill-[#C6A77B]/50'
                        : 'text-[#F0EBE6]'
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-[#9B938A]">({product.reviewCount} تقييم)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-2xl font-semibold text-[#171717]">
                {product.salePrice ?? product.price}₪
              </span>
              {product.salePrice && (
                <>
                  <span className="text-lg text-[#9B938A] line-through">{product.price}₪</span>
                  <span className="bg-[#C6A77B] text-white text-xs px-3 py-1 rounded-full">
                    وفر {Math.round((1 - product.salePrice / product.price) * 100)}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-[#9B938A] leading-relaxed">{product.shortDescription}</p>

            {/* Quantity */}
            <div className="mt-6">
              <span className="text-sm font-medium text-[#171717] block mb-2">الكمية</span>
              <div className="flex items-center border border-[#F0EBE6] rounded-lg overflow-hidden w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F0EBE6] transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F0EBE6] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Stock */}
            <p className="mt-3 text-sm">
              {product.stock > 0 ? (
                <span className="text-[#4CAF50]">متوفر ({product.stock} قطعة)</span>
              ) : (
                <span className="text-[#D32F2F]">نفذ من المخزن</span>
              )}
            </p>

            {/* Actions */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                أضف للسلة
              </button>
              <button
                onClick={handleWishlist}
                className={`btn-ghost w-full ${inWishlist ? 'border-[#C6A77B] text-[#C6A77B]' : ''}`}
              >
                <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                {inWishlist ? 'في المفضلة' : 'أضف للمفضلة'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#9B938A]">
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-[#C6A77B]" />
                <span>توصيل سريع</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCcw size={16} className="text-[#C6A77B]" />
                <span>إرجاع خلال 14 يوم</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock size={16} className="text-[#C6A77B]" />
                <span>دفع آمن</span>
              </div>
            </div>

            {/* Shipping info */}
            <div className="mt-4 text-sm text-[#9B938A]">
              <p>الشحن: يتم التوصيل خلال 2–5 أيام عمل</p>
              <p className="mt-1">
                {shippingRegions.map((r, i) => (
                  <span key={r.id}>
                    {r.name} {r.cost}₪{i < shippingRegions.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-[#F0EBE6] overflow-x-auto">
            {[
              { key: 'desc' as const, label: 'الوصف' },
              { key: 'specs' as const, label: 'المواصفات' },
              { key: 'shipping' as const, label: 'الشحن والإرجاع' },
              { key: 'reviews' as const, label: 'المراجعات' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'text-[#C6A77B] border-[#C6A77B]'
                    : 'text-[#9B938A] border-transparent hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="py-6">
            {activeTab === 'desc' && (
              <p className="text-[#9B938A] leading-relaxed max-w-3xl">{product.description}</p>
            )}
            {activeTab === 'specs' && (
              <div className="max-w-lg">
                {product.specs?.map((spec, i) => (
                  <div key={i} className="flex py-3 border-b border-[#F0EBE6]">
                    <span className="w-40 text-sm text-[#9B938A] font-medium shrink-0">{spec.label}</span>
                    <span className="text-sm text-[#171717]">{spec.value}</span>
                  </div>
                )) || <p className="text-[#9B938A]">لا توجد مواصفات إضافية</p>}
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="max-w-lg space-y-3 text-[#9B938A]">
                {shippingRegions.map((r) => (
                  <div key={r.id} className="flex items-center gap-2">
                    <Truck size={16} className="text-[#C6A77B]" />
                    <span>{r.name}: {r.cost}₪ (2-5 أيام عمل)</span>
                  </div>
                ))}
                <p className="pt-3 border-t border-[#F0EBE6]">التوصيل مجاني للطلبات فوق 200₪</p>
                <p>يمكنكِ الإرجاع خلال 14 يوم من استلام الطلب</p>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={24}
                        className={i < fullStars ? 'text-[#C6A77B] fill-[#C6A77B]' : 'text-[#F0EBE6]'}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-medium">{product.rating}</span>
                  <span className="text-[#9B938A]">({product.reviewCount} تقييم)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display font-medium text-2xl text-[#171717] mb-6">
              منتجات قد تعجبكِ
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
