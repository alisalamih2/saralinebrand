import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, ClipboardList, MapPin, Heart, LogOut } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';

const tabs = [
  { id: 'profile', label: 'ملفي الشخصي', icon: User },
  { id: 'orders', label: 'طلباتي', icon: ClipboardList },
  { id: 'addresses', label: 'عناويني', icon: MapPin },
  { id: 'wishlist', label: 'المفضلة', icon: Heart },
];

const mockOrders = [
  { id: 'SL-2025-001234', date: '2025-05-15', total: 350, status: 'delivered', items: 3 },
  { id: 'SL-2025-001198', date: '2025-04-28', total: 180, status: 'shipped', items: 2 },
  { id: 'SL-2025-001045', date: '2025-03-10', total: 450, status: 'confirmed', items: 4 },
];

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
};

const statusLabels: Record<string, string> = {
  pending: 'معلق',
  confirmed: 'مؤكد',
  shipped: 'تم الشحن',
  delivered: 'تم التوصيل',
  cancelled: 'ملغي',
};

export default function Account() {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || 'سارة أحمد',
    email: user?.email || 'sara@example.com',
    phone: '0599123456',
  });

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-10">
        <h1 className="font-display text-3xl font-medium text-[#171717] mb-8">حسابي</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-60 shrink-0">
            <div className="bg-white rounded-xl border border-[#F0EBE6] overflow-hidden">
              <div className="p-5 text-center border-b border-[#F0EBE6]">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#E7D7C9] flex items-center justify-center text-xl font-display font-semibold text-[#171717]">
                  {profileData.name.charAt(0)}
                </div>
                <p className="font-medium text-[#171717] mt-2">{profileData.name}</p>
                <p className="text-xs text-[#9B938A]">{profileData.email}</p>
              </div>
              <nav>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-colors text-right ${
                      activeTab === tab.id
                        ? 'text-[#C6A77B] bg-[rgba(198,167,123,0.08)] border-r-[3px] border-[#C6A77B] font-medium'
                        : 'text-[#9B938A] hover:bg-[#FAF8F6]'
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </button>
                ))}
              </nav>
              <div className="p-4 border-t border-[#F0EBE6]">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={18} />
                  تسجيل خروج
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl border border-[#F0EBE6] p-6">
                <h2 className="font-display text-xl font-medium text-[#171717] mb-6">ملفي الشخصي</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">الاسم الكامل</label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B]"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg bg-[#FAF8F6] text-[#9B938A]"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#171717] font-medium block mb-1.5">رقم الهاتف</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B]"
                    />
                  </div>
                  <button className="btn-primary mt-2">حفظ التغييرات</button>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="font-display text-xl font-medium text-[#171717] mb-6">طلباتي</h2>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="bg-white rounded-xl border border-[#F0EBE6] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div>
                          <p className="font-medium text-[#171717]">طلب #{order.id}</p>
                          <p className="text-xs text-[#9B938A]">{order.date}</p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[order.status]}`}>
                          {statusLabels[order.status]}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#F0EBE6]">
                        <span className="text-sm text-[#9B938A]">{order.items} منتجات</span>
                        <span className="font-semibold">{order.total}₪</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h2 className="font-display text-xl font-medium text-[#171717] mb-6">عناويني</h2>
                <div className="bg-white rounded-xl border border-[#F0EBE6] p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="bg-[#C6A77B]/10 text-[#C6A77B] text-xs px-2 py-0.5 rounded-full font-medium">افتراضي</span>
                      <p className="font-medium text-[#171717] mt-2">{profileData.name}</p>
                      <p className="text-sm text-[#9B938A] mt-1">{profileData.phone}</p>
                      <p className="text-sm text-[#9B938A] mt-1">رام الله، شارع الرشيد، مبنى 15</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="font-display text-xl font-medium text-[#171717] mb-6">المفضلة</h2>
                <Link to="/wishlist" className="btn-secondary">عرض المفضلة</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
