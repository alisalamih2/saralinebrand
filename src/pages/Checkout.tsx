import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, CreditCard, ChevronLeft } from 'lucide-react';
import { useCartStore } from '@/stores/useCartStore';
import { useUIStore } from '@/stores/useUIStore';
import { shippingRegions } from '@/data/products';
import { useCatalogStore } from '@/stores/useCatalogStore';

const westBankCities = ['رام الله', 'نابلس', 'الخليل', 'بيت لحم', 'جنين', 'طولكرم', 'قلقيلية', 'أريحا', 'سلواد', 'بيتونيا', 'البيرة', 'أبو ديس', 'العيزرية', 'المعسكر'];
const jerusalemCities = ['القدس', 'أبو ديس'];
const insideCities = ['يافا', 'حيفا', 'الناصرة', 'عكا', 'الطيبة', 'أم الفحم', 'اللد', 'الرملة', 'بئر السبع', 'رهط', 'وادي عارة', 'الطيرة', 'كفر قاسم', 'كفر قرع', 'جسر الزرقاء', 'الفريديس', 'سخنين', 'شفا عمرو', 'دير حنا', 'عرابة', 'كابول', 'الشاغور', 'إكسال', 'مجد الكروم', 'دالية الكروم', 'عين ماهل', 'جت', 'قلنسوة', 'الرينة', 'باقة الغربية'];

export default function Checkout() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const addToast = useUIStore((s) => s.addToast);
  const addOrder = useCatalogStore((s) => s.addOrder);
  const [step, setStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    altPhone: '',
    region: '',
    city: '',
    address: '',
    notes: '',
  });
  const [selectedRegion, setSelectedRegion] = useState('');

  const subtotal = getSubtotal();
  const shippingCost = selectedRegion
    ? shippingRegions.find((r) => r.id === selectedRegion)?.cost ?? 20
    : 0;
  const total = subtotal + shippingCost;

  const getCitiesForRegion = () => {
    switch (selectedRegion) {
      case 'west-bank': return westBankCities;
      case 'jerusalem': return jerusalemCities;
      case 'inside': return insideCities;
      default: return [];
    }
  };

  const handleSubmit = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.phone || !formData.region || !formData.city || !formData.address) {
        addToast('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
      }
      setStep(2);
    } else {
      const regionLabel = shippingRegions.find((r) => r.id === selectedRegion)?.name || 'الضفة الغربية';
      const orderIdCreated = addOrder({
        customer: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        region: regionLabel,
        city: formData.city,
        amount: total,
        items: items.map((i) => ({
          name: i.name,
          qty: i.quantity,
          price: i.salePrice ?? i.price,
        })),
      });

      setOrderId(orderIdCreated);
      setOrderComplete(true);
      clearCart();
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#FAF8F6] pt-[72px] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-[#4CAF50]/10">
            <CheckCircle size={40} className="text-[#4CAF50]" />
          </div>
          <h1 className="font-display text-3xl font-medium text-[#171717]">
            تم تأكيد طلبكِ بنجاح!
          </h1>
          <p className="text-[#9B938A] mt-3">رقم الطلب: #SL-2025-{orderId}</p>
          <p className="text-[#9B938A] mt-1">سنقوم بالتواصل معكِ قريباً لتأكيد الطلب</p>
          <Link to="/account" className="btn-primary mt-6 inline-flex">
            تتبع الطلب
          </Link>
          <Link to="/shop" className="block text-[#C6A77B] mt-3 hover:underline">
            العودة للتسوق
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F6] pt-[72px] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl text-[#171717]">السلة فارغة</h1>
          <Link to="/shop" className="btn-primary mt-4 inline-flex">تسوقي الآن</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-10">
        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { num: 1, label: 'المعلومات' },
            { num: 2, label: 'الدفع' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-4">
              {i > 0 && <div className={`w-12 h-[2px] ${step >= s.num ? 'bg-[#C6A77B]' : 'bg-[#F0EBE6]'}`} />}
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= s.num ? 'bg-[#C6A77B] text-white' : 'bg-[#F0EBE6] text-[#9B938A]'
                  }`}
                >
                  {step > s.num ? '✓' : s.num}
                </div>
                <span className={`text-xs mt-1 ${step >= s.num ? 'text-[#171717]' : 'text-[#9B938A]'}`}>
                  {s.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-10 max-w-4xl mx-auto">
          {/* Form */}
          <div className="flex-1">
            {step === 1 && (
              <div className="bg-white rounded-xl border border-[#F0EBE6] p-6">
                <h2 className="font-display text-xl font-medium text-[#171717] mb-6">
                  معلومات التوصيل
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">الاسم الكامل *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] transition-all"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-[#171717] font-medium block mb-1.5">رقم الهاتف *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05XX XXX XXX"
                        className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-[#9B938A] block mb-1.5">رقم هاتف بديل (اختياري)</label>
                      <input
                        type="tel"
                        value={formData.altPhone}
                        onChange={(e) => setFormData({ ...formData, altPhone: e.target.value })}
                        className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">المنطقة *</label>
                    <select
                      value={selectedRegion}
                      onChange={(e) => {
                        setSelectedRegion(e.target.value);
                        setFormData({ ...formData, region: e.target.value, city: '' });
                      }}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] bg-white"
                      required
                    >
                      <option value="">اختر المنطقة</option>
                      {shippingRegions.map((r) => (
                        <option key={r.id} value={r.id}>{r.name} ({r.cost}₪)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">المدينة *</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] bg-white"
                      required
                      disabled={!selectedRegion}
                    >
                      <option value="">اختر المدينة</option>
                      {getCitiesForRegion().map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">العنوان بالتفصيل *</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="اسم الشارع، رقم المبنى، الطابق..."
                      rows={3}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] transition-all resize-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#9B938A] block mb-1.5">ملاحظات إضافية (اختياري)</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={2}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] transition-all resize-none"
                    />
                  </div>
                </div>
                <button onClick={handleSubmit} className="btn-primary w-full mt-6">
                  متابعة
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#F0EBE6] p-6">
                  <h2 className="font-display text-xl font-medium text-[#171717] mb-4">
                    طريقة الدفع
                  </h2>
                  <div className="border-2 border-[#C6A77B] bg-[rgba(198,167,123,0.05)] rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <CreditCard size={24} className="text-[#C6A77B]" />
                      <div>
                        <p className="font-medium text-[#171717]">الدفع عند الاستلام</p>
                        <p className="text-sm text-[#9B938A]">ادفعي نقداً عند استلام طلبكِ</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost flex-1">
                    <ChevronLeft size={16} />
                    رجوع
                  </button>
                  <button onClick={handleSubmit} className="btn-primary flex-[2]">
                    تأكيد الطلب
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-[320px] shrink-0">
            <div className="bg-white rounded-xl border border-[#F0EBE6] p-5 lg:sticky lg:top-24">
              <h3 className="font-semibold text-[#171717] mb-4">ملخص الطلب</h3>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{item.name}</p>
                      <p className="text-xs text-[#9B938A]">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">{((item.salePrice ?? item.price) * item.quantity).toFixed(0)}₪</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[#F0EBE6] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">المجموع</span>
                  <span>{subtotal.toFixed(0)}₪</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9B938A]">الشحن</span>
                  <span>{shippingCost === 0 ? 'مجاني' : `${shippingCost}₪`}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F0EBE6]">
                  <span className="font-semibold">الإجمالي</span>
                  <span className="font-display text-lg font-semibold">{total.toFixed(0)}₪</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
