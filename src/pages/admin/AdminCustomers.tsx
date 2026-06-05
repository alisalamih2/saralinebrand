import { useState } from 'react';
import { Search, Mail, Phone, ShoppingBag, Banknote } from 'lucide-react';

const customers = [
  { id: 1, name: 'سارة أحمد', email: 'sara@example.com', phone: '0599123456', orders: 8, spent: 2450, joined: '2024-01-15' },
  { id: 2, name: 'نور محمد', email: 'noor@example.com', phone: '0599234567', orders: 5, spent: 1280, joined: '2024-03-22' },
  { id: 3, name: 'ليلا خالد', email: 'laila@example.com', phone: '0599345678', orders: 12, spent: 3890, joined: '2023-08-10' },
  { id: 4, name: 'رنا عبدالله', email: 'rana@example.com', phone: '0599456789', orders: 3, spent: 650, joined: '2025-01-05' },
  { id: 5, name: 'هند فارس', email: 'hind@example.com', phone: '0599567890', orders: 6, spent: 1820, joined: '2024-06-18' },
  { id: 6, name: 'مريم إبراهيم', email: 'mariam@example.com', phone: '0599678901', orders: 4, spent: 950, joined: '2024-11-30' },
  { id: 7, name: 'فاطمة سعيد', email: 'fatima@example.com', phone: '0599789012', orders: 9, spent: 3100, joined: '2023-12-20' },
  { id: 8, name: 'أمل حسن', email: 'amal@example.com', phone: '0599890123', orders: 2, spent: 420, joined: '2025-02-14' },
];

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null);

  const filtered = customers.filter((c) => !search || c.name.includes(search) || c.email.includes(search) || c.phone.includes(search));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">العملاء</h1>

      <div className="relative max-w-xs">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث عن عميل..."
          className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#1E1E1E', border: '1px solid #333333' }} />
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <table className="w-full">
          <thead><tr style={{ background: '#171717' }}>
            {['العميل', 'البريد', 'الهاتف', 'الطلبات', 'إجمالي الإنفاق', 'تاريخ الانضمام'].map((h) => (
              <th key={h} className="text-right px-5 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-[#2A2A2A] cursor-pointer transition-colors" style={{ borderBottom: '1px solid #333333' }} onClick={() => setSelectedCustomer(c)}>
                <td className="px-5 py-3.5"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium text-white" style={{ background: 'rgba(198,167,123,0.2)' }}>{c.name.charAt(0)}</div><span className="text-sm text-white">{c.name}</span></div></td>
                <td className="px-5 py-3.5 text-sm text-[#9B938A]">{c.email}</td>
                <td className="px-5 py-3.5 text-sm text-[#9B938A]">{c.phone}</td>
                <td className="px-5 py-3.5 text-sm text-white">{c.orders}</td>
                <td className="px-5 py-3.5 text-sm text-white font-medium">{c.spent.toLocaleString()}₪</td>
                <td className="px-5 py-3.5 text-sm text-[#6B6560]">{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedCustomer(null)} />
          <div className="relative w-full max-w-[400px] h-full overflow-y-auto p-6" style={{ background: '#1E1E1E', borderLeft: '1px solid #333333' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold">ملف العميل</h2>
              <button onClick={() => setSelectedCustomer(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] text-[#9B938A]">✕</button>
            </div>
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-medium text-white mx-auto" style={{ background: 'rgba(198,167,123,0.2)' }}>{selectedCustomer.name.charAt(0)}</div>
            <h3 className="text-white text-center font-semibold mt-3">{selectedCustomer.name}</h3>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[#9B938A]"><Mail size={16} /> {selectedCustomer.email}</div>
              <div className="flex items-center gap-3 text-[#9B938A]"><Phone size={16} /> {selectedCustomer.phone}</div>
              <div className="flex items-center gap-3 text-[#9B938A]"><ShoppingBag size={16} /> {selectedCustomer.orders} طلبات</div>
              <div className="flex items-center gap-3 text-[#9B938A]"><Banknote size={16} /> {selectedCustomer.spent.toLocaleString()}₪ إجمالي الإنفاق</div>
            </div>
            <a href={`https://wa.me/972${selectedCustomer.phone.replace(/^0/, '')}`} target="_blank" rel="noopener noreferrer"
              className="block w-full py-3 text-center rounded-lg text-[#171717] font-medium mt-6 hover:opacity-90" style={{ background: '#C6A77B' }}>تواصل عبر واتساب</a>
          </div>
        </div>
      )}
    </div>
  );
}
