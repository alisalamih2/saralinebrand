import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/stores/useCartStore';
import { shippingRegions } from '@/data/products';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeDrawer,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotal,
  } = useCartStore();

  if (!isOpen) return null;

  const subtotal = getSubtotal();
  const shipping = subtotal >= 200 ? 0 : 20;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-[300]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[rgba(23,23,23,0.4)] transition-opacity duration-300"
        onClick={closeDrawer}
      />
      {/* Drawer */}
      <div className="absolute top-0 left-0 h-full w-full max-w-[420px] bg-[#FAF8F6] shadow-[0_16px_48px_rgba(23,23,23,0.15)] flex flex-col"
        style={{ animation: 'slideIn 0.4s cubic-bezier(0.32, 0.72, 0, 1)' }}
      >
        <style>{`
          @keyframes slideIn {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
        `}</style>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#F0EBE6]">
          <h2 className="font-display text-xl font-medium text-[#171717]">سلة التسوق</h2>
          <button
            onClick={closeDrawer}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <ShoppingBag size={64} className="text-[#E7D7C9] mb-4" />
            <h3 className="font-display text-lg text-[#9B938A]">سلتك فارغة</h3>
            <p className="text-sm text-[#9B938A] mt-2 text-center">
              تصفح منتجاتنا واختي ما يناسبك
            </p>
            <Link
              to="/shop"
              onClick={closeDrawer}
              className="btn-primary mt-6"
            >
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 pb-4 border-b border-[#F0EBE6]"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-[100px] object-cover rounded-md"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeDrawer}
                      className="text-sm font-medium text-[#171717] hover:text-[#C6A77B] transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm font-semibold text-[#171717] mt-1">
                      {(item.salePrice ?? item.price)}₪
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center border border-[#F0EBE6] rounded-md hover:border-[#C6A77B] transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center border border-[#F0EBE6] rounded-md hover:border-[#C6A77B] transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="mr-auto text-[#9B938A] hover:text-[#D32F2F] transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-[#F0EBE6] bg-white">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">المجموع الفرعي</span>
                  <span className="font-medium">{subtotal}₪</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">الشحن</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'مجاني' : `${shipping}₪`}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F0EBE6]">
                  <span className="font-semibold">الإجمالي</span>
                  <span className="font-display text-lg font-semibold">{total}₪</span>
                </div>
              </div>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="btn-primary w-full mt-4 text-center"
              >
                إتمام الطلب
              </Link>
              <button
                onClick={closeDrawer}
                className="w-full mt-3 text-sm text-[#C6A77B] hover:underline text-center"
              >
                مواصلة التسوق
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
