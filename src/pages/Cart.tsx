import { Link } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, X, Tag } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/stores/useCartStore';
import { useUIStore } from '@/stores/useUIStore';

export default function Cart() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
  const addToast = useUIStore((s) => s.addToast);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const shipping = subtotal >= 200 ? 0 : 20;
  const discount = appliedCoupon ? Math.min(subtotal * 0.15, 50) : 0;
  const total = subtotal + shipping - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SARALINE15') {
      setAppliedCoupon(couponCode);
      addToast('تم تطبيق الكوبون بنجاح! خصم 15%');
      setCouponCode('');
    } else {
      addToast('كود الخصم غير صالح', 'error');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F6] pt-[72px] flex items-center justify-center">
        <div className="text-center py-20">
          <ShoppingBag size={80} className="text-[#E7D7C9] mx-auto mb-4" />
          <h1 className="font-display text-3xl text-[#9B938A]">سلتكِ فارغة</h1>
          <p className="text-[#9B938A] mt-2">تصفحي منتجاتنا واختي ما يناسبكِ</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">
            تصفحي المنتجات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-10">
        <h1 className="font-display text-3xl font-medium text-[#171717] text-center">
          سلة التسوق
        </h1>
        <p className="text-center text-[#9B938A] mt-2">
          {items.reduce((sum, i) => sum + i.quantity, 0)} منتجات
        </p>

        <div className="flex flex-col lg:flex-row gap-10 mt-8">
          {/* Cart Items */}
          <div className="flex-1">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-4 py-5 border-b border-[#F0EBE6]"
              >
                <Link to={`/product/${item.slug}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-[120px] object-cover rounded-lg shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.slug}`}
                    className="font-medium text-[#171717] hover:text-[#C6A77B] transition-colors"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm font-semibold text-[#171717] mt-1">
                    {(item.salePrice ?? item.price)}₪
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-[#F0EBE6] rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F0EBE6]"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F0EBE6]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-[#9B938A] hover:text-[#D32F2F] transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
                <div className="text-left shrink-0">
                  <span className="font-semibold text-[#171717]">
                    {((item.salePrice ?? item.price) * item.quantity).toFixed(0)}₪
                  </span>
                </div>
              </div>
            ))}
            <button
              onClick={clearCart}
              className="text-sm text-[#9B938A] hover:text-[#D32F2F] mt-4 transition-colors"
            >
              إفراغ السلة
            </button>
          </div>

          {/* Summary */}
          <div className="w-full lg:w-[360px] shrink-0">
            <div className="bg-white rounded-xl border border-[#F0EBE6] p-6 lg:sticky lg:top-24">
              <h3 className="font-semibold text-[#171717] mb-4">ملخص الطلب</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">المجموع الفرعي</span>
                  <span>{subtotal.toFixed(0)}₪</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">الشحن</span>
                  <span>{shipping === 0 ? 'مجاني' : `${shipping}₪`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#4CAF50]">
                    <span>الخصم</span>
                    <span>-{discount.toFixed(0)}₪</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-[#F0EBE6]">
                  <span className="font-semibold text-[#171717]">الإجمالي</span>
                  <span className="font-display text-xl font-semibold">{total.toFixed(0)}₪</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-5 pt-4 border-t border-[#F0EBE6]">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B938A]" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="كود الخصم"
                      className="w-full pr-9 pl-3 py-2.5 border border-[#F0EBE6] rounded-lg text-sm outline-none focus:border-[#C6A77B]"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 bg-[#C6A77B] text-white text-sm rounded-lg hover:bg-[#B8986A] transition-colors shrink-0"
                  >
                    تطبيق
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="text-xs text-[#4CAF50] mt-2">
                    ✓ كوبون {appliedCoupon} مفعل (خصم 15%)
                  </p>
                )}
              </div>

              {/* Note */}
              <textarea
                placeholder="ملاحظات الطلب (اختياري)"
                rows={2}
                className="w-full mt-4 p-3 border border-[#F0EBE6] rounded-lg text-sm outline-none focus:border-[#C6A77B] resize-none"
              />

              <Link
                to="/checkout"
                className="btn-primary w-full mt-5 text-center"
              >
                إتمام الطلب
              </Link>
              <Link
                to="/shop"
                className="block text-center text-sm text-[#C6A77B] mt-3 hover:underline"
              >
                مواصلة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
