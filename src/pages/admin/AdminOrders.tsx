import { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { useCatalogStore } from '@/stores/useCatalogStore';

const statusStyles: Record<string, string> = {
  pending: 'bg-[rgba(198,167,123,0.15)] text-[#C6A77B]',
  confirmed: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]',
  preparing: 'bg-[rgba(255,152,0,0.15)] text-[#FF9800]',
  shipped: 'bg-[rgba(33,150,243,0.15)] text-[#2196F3]',
  delivered: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]',
  cancelled: 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]',
};
const statusLabels: Record<string, string> = { pending: 'معلق', confirmed: 'مؤكد', preparing: 'قيد التجهيز', shipped: 'تم الشحن', delivered: 'تم التوصيل', cancelled: 'ملغي' };
const nextStatus: Record<string, string> = { pending: 'confirmed', confirmed: 'preparing', preparing: 'shipped', shipped: 'delivered' };

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useCatalogStore();
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  const filtered = orders.filter((o) => {
    const matchSearch = !filter || o.customer.includes(filter) || o.id.includes(filter) || o.phone.includes(filter);
    const matchStatus = !statusFilter || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">الطلبات</h1>

      {/* Filter bar */}
      <div className="rounded-lg p-4 flex flex-wrap gap-3" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
          <input type="text" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="البحث في الطلبات..."
            className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none" style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}>
          <option value="">كل الحالات</option>
          {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      {/* Orders table */}
      <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#171717' }}>
                {['رقم الطلب', 'العميل', 'التاريخ', 'المنطقة', 'المبلغ', 'الحالة', 'إجراءات'].map((h) => (
                  <th key={h} className="text-right px-5 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#2A2A2A] transition-colors" style={{ borderBottom: '1px solid #333333' }}>
                  <td className="px-5 py-3.5 text-sm text-[#C6A77B]">{order.id}</td>
                  <td className="px-5 py-3.5 text-sm text-white">{order.customer}<br/><span className="text-xs text-[#6B6560]">{order.phone}</span></td>
                  <td className="px-5 py-3.5 text-sm text-[#9B938A]">{order.date}</td>
                  <td className="px-5 py-3.5 text-sm text-[#9B938A]">{order.region}</td>
                  <td className="px-5 py-3.5 text-sm text-white font-medium">{order.amount}₪</td>
                  <td className="px-5 py-3.5"><span className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyles[order.status]}`}>{statusLabels[order.status]}</span></td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedOrderId(order.id)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#6B6560] hover:text-[#C6A77B] transition-colors cursor-pointer"><Eye size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail panel */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedOrderId(null)} />
          <div className="relative w-full max-w-[500px] h-full overflow-y-auto" style={{ background: '#1E1E1E', borderLeft: '1px solid #333333' }}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-semibold">طلب {selectedOrder.id}</h2>
                <button onClick={() => setSelectedOrderId(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#9B938A] cursor-pointer">✕</button>
              </div>

              {/* Customer info */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-[#9B938A] mb-3">معلومات العميل</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-white">{selectedOrder.customer}</p>
                  <p className="text-[#9B938A]">{selectedOrder.phone}</p>
                  <p className="text-[#9B938A]">{selectedOrder.address}</p>
                  <p className="text-[#9B938A]">{selectedOrder.city} · {selectedOrder.region}</p>
                </div>
              </div>

              {/* Items */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-[#9B938A] mb-3">المنتجات</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm pb-1" style={{ borderBottom: '1px solid #333333' }}>
                      <div><p className="text-white">{item.name}</p><p className="text-[#6B6560]">x{item.qty}</p></div>
                      <span className="text-white font-medium">{item.price * item.qty}₪</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-3 mt-3" style={{ borderTop: '2px solid #333333' }}>
                  <span className="text-white font-semibold">الإجمالي</span>
                  <span className="text-white font-bold text-lg">{selectedOrder.amount}₪</span>
                </div>
              </div>

              {/* Status update */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-[#9B938A] mb-3">تحديث الحالة</h3>
                <div className="flex items-center gap-3">
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${statusStyles[selectedOrder.status]}`}>{statusLabels[selectedOrder.status]}</span>
                  {nextStatus[selectedOrder.status] && (
                    <button onClick={() => handleUpdateStatus(selectedOrder.id, nextStatus[selectedOrder.status])}
                      className="text-sm text-[#C6A77B] hover:underline cursor-pointer">
                      تحديث إلى {statusLabels[nextStatus[selectedOrder.status]]} →
                    </button>
                  )}
                </div>
              </div>

              <a href={`https://wa.me/972${selectedOrder.phone.replace(/^0/, '')}`} target="_blank" rel="noopener noreferrer"
                className="block w-full py-3 text-center rounded-lg text-[#171717] font-medium hover:opacity-90 transition-opacity" style={{ background: '#C6A77B' }}>
                تواصل مع العميل عبر واتساب
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
