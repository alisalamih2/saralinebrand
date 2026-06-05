import { DollarSign, ShoppingBag, Users, Package, ArrowUp, ArrowDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const stats = [
  { icon: DollarSign, label: 'الإيرادات', value: '12,450₪', change: '+12.5%', up: true },
  { icon: ShoppingBag, label: 'الطلبات', value: '156', change: '+8.2%', up: true },
  { icon: Users, label: 'العملاء', value: '423', change: '+15.3%', up: true },
  { icon: Package, label: 'المنتجات', value: '89', change: '-2.1%', up: false },
];

const chartData = [
  { name: '1', value: 3200 },
  { name: '5', value: 4100 },
  { name: '10', value: 3800 },
  { name: '15', value: 5200 },
  { name: '20', value: 4800 },
  { name: '25', value: 6100 },
  { name: '30', value: 7200 },
];

const recentOrders = [
  { id: '#SL-2025-001234', customer: 'سارة أحمد', phone: '0599123456', date: '2025-06-04', amount: 350, status: 'confirmed' },
  { id: '#SL-2025-001233', customer: 'نور محمد', phone: '0599234567', date: '2025-06-04', amount: 180, status: 'pending' },
  { id: '#SL-2025-001232', customer: 'ليلا خالد', phone: '0599345678', date: '2025-06-03', amount: 420, status: 'shipped' },
  { id: '#SL-2025-001231', customer: 'رنا عبدالله', phone: '0599456789', date: '2025-06-03', amount: 95, status: 'delivered' },
  { id: '#SL-2025-001230', customer: 'هند فارس', phone: '0599567890', date: '2025-06-02', amount: 280, status: 'pending' },
];

const statusStyles: Record<string, string> = {
  pending: 'bg-[rgba(198,167,123,0.15)] text-[#C6A77B]',
  confirmed: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]',
  shipped: 'bg-[rgba(33,150,243,0.15)] text-[#2196F3]',
  delivered: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]',
  cancelled: 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]',
};

const statusLabels: Record<string, string> = {
  pending: 'معلق', confirmed: 'مؤكد', shipped: 'تم الشحن', delivered: 'تم التوصيل', cancelled: 'ملغي',
};

const topProducts = [
  { rank: 1, name: 'سوار ذهبي سلسلة دقيق', sales: 45, revenue: '3,825₪', image: '/assets/product-1.jpg' },
  { rank: 2, name: 'ساعة روز جولد جلد', sales: 32, revenue: '8,960₪', image: '/assets/product-2.jpg' },
  { rank: 3, name: 'حلق لؤلؤ بريول ذهبي', sales: 28, revenue: '3,360₪', image: '/assets/product-6.jpg' },
  { rank: 4, name: 'طقم خواتم ذهبية', sales: 24, revenue: '3,480₪', image: '/assets/product-4.jpg' },
  { rank: 5, name: 'أسورة ذهبية منقوشة', sales: 20, revenue: '3,900₪', image: '/assets/product-7.jpg' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="rounded-lg p-5" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#9B938A]">{stat.label}</span>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(198,167,123,0.1)' }}>
                <stat.icon size={20} className="text-[#C6A77B]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white mt-3">{stat.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {stat.up ? <ArrowUp size={14} className="text-[#4CAF50]" /> : <ArrowDown size={14} className="text-[#EF5350]" />}
              <span className={`text-xs ${stat.up ? 'text-[#4CAF50]' : 'text-[#EF5350]'}`}>{stat.change}</span>
              <span className="text-xs text-[#6B6560]">vs الشهر الماضي</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Chart */}
        <div className="flex-1 rounded-lg p-6" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">مبيعات الشهر</h3>
            <div className="flex gap-2">
              {['يومي', 'أسبوعي', 'شهري'].map((p, i) => (
                <button key={p} className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  i === 2 ? 'text-[#171717] font-medium' : 'text-[#9B938A] border border-[#333333] hover:border-[#C6A77B]'
                }`} style={i === 2 ? { background: '#C6A77B' } : {}}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C6A77B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C6A77B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="name" stroke="#6B6560" fontSize={11} />
              <YAxis stroke="#6B6560" fontSize={11} />
              <Tooltip
                contentStyle={{ background: '#1E1E1E', border: '1px solid #333333', borderRadius: 8, color: '#fff' }}
              />
              <Area type="monotone" dataKey="value" stroke="#C6A77B" fill="url(#goldGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="w-full xl:w-[340px] rounded-lg p-6" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
          <h3 className="text-white font-semibold mb-5">أفضل المنتجات</h3>
          <div className="space-y-4">
            {topProducts.map((p) => (
              <div key={p.rank} className="flex items-center gap-3 pb-3" style={{ borderBottom: '1px solid #333333' }}>
                <span className="text-sm text-[#6B6560] w-5 text-center">{p.rank}</span>
                <img src={p.image} alt={p.name} className="w-10 h-12 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{p.name}</p>
                  <p className="text-xs text-[#6B6560]">{p.sales} مبيع</p>
                </div>
                <span className="text-sm text-white font-medium shrink-0">{p.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid #333333' }}>
          <h3 className="text-white font-semibold">آخر الطلبات</h3>
          <Link to="/admin/orders" className="text-sm text-[#C6A77B] hover:underline">عرض الكل</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#171717' }}>
                {['رقم الطلب', 'العميل', 'الهاتف', 'التاريخ', 'المبلغ', 'الحالة'].map((h) => (
                  <th key={h} className="text-right px-5 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#2A2A2A] transition-colors" style={{ borderBottom: '1px solid #333333' }}>
                  <td className="px-5 py-3.5 text-sm">
                    <Link to={`/admin/orders`} className="text-[#C6A77B] hover:underline">{order.id}</Link>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-white">{order.customer}</td>
                  <td className="px-5 py-3.5 text-sm text-[#9B938A]">{order.phone}</td>
                  <td className="px-5 py-3.5 text-sm text-[#9B938A]">{order.date}</td>
                  <td className="px-5 py-3.5 text-sm text-white font-medium">{order.amount}₪</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyles[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
