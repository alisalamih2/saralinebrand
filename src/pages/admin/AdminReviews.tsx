import { useState } from 'react';
import { Star, Check, X, Search } from 'lucide-react';

const allReviews = [
  { id: 1, product: 'سوار ذهبي سلسلة دقيق', productImg: '/assets/product-1.jpg', customer: 'سارة أحمد', rating: 5, text: 'منتج رائع وجودة ممتازة! أنصح به بشدة.', date: '2025-06-01', status: 'pending' },
  { id: 2, product: 'ساعة روز جولد جلد', productImg: '/assets/product-2.jpg', customer: 'نور محمد', rating: 4, text: 'جميلة جداً لكن الحزام أطول مما توقعت.', date: '2025-05-28', status: 'approved' },
  { id: 3, product: 'حلق لؤلؤ بريول ذهبي', productImg: '/assets/product-6.jpg', customer: 'ليلا خالد', rating: 5, text: 'أروع حلق اشتريته في حياتي! أنيقة وراقية.', date: '2025-05-25', status: 'pending' },
  { id: 4, product: 'طقم خواتم ذهبية', productImg: '/assets/product-4.jpg', customer: 'رنا عبدالله', rating: 3, text: 'الخواتم حلوة بس الكبير كان واسع شوي.', date: '2025-05-20', status: 'rejected' },
  { id: 5, product: 'أسورة ذهبية منقوشة', productImg: '/assets/product-7.jpg', customer: 'هند فارس', rating: 5, text: 'فخامة ولا أروع! التغليف كان روعة كمان.', date: '2025-05-18', status: 'approved' },
  { id: 6, product: 'شنطة كروس كريم', productImg: '/assets/product-3.jpg', customer: 'مريم إبراهيم', rating: 4, text: 'حلوة وعملية. السلسلة ذهبية تلبس مع كل شي.', date: '2025-05-15', status: 'pending' },
];

const statusStyles: Record<string, string> = {
  pending: 'bg-[rgba(198,167,123,0.15)] text-[#C6A77B]',
  approved: 'bg-[rgba(76,175,80,0.15)] text-[#4CAF50]',
  rejected: 'bg-[rgba(239,83,80,0.15)] text-[#EF5350]',
};
const statusLabels: Record<string, string> = { pending: 'معلق', approved: 'مقبول', rejected: 'مرفوض' };

export default function AdminReviews() {
  const [reviews, setReviews] = useState(allReviews);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  const filtered = reviews.filter((r) => {
    const matchStatus = !statusFilter || r.status === statusFilter;
    const matchSearch = !search || r.product.includes(search) || r.customer.includes(search);
    return matchStatus && matchSearch;
  });

  const updateStatus = (id: number, newStatus: string) => {
    setReviews(reviews.map((r) => r.id === id ? { ...r, status: newStatus } : r));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">المراجعات</h1>

      <div className="rounded-lg p-4 flex flex-wrap gap-3" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6560]" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث..."
            className="w-full pr-9 pl-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#171717', border: '1px solid #333333' }} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none" style={{ background: '#171717', border: '1px solid #333333', color: '#9B938A' }}>
          <option value="">كل الحالات</option>
          <option value="pending">معلق</option>
          <option value="approved">مقبول</option>
          <option value="rejected">مرفوض</option>
        </select>
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: '#1E1E1E', border: '1px solid #333333' }}>
        <table className="w-full">
          <thead><tr style={{ background: '#171717' }}>
            {['المنتج', 'العميل', 'التقييم', 'المراجعة', 'التاريخ', 'الحالة', 'إجراءات'].map((h) => (
              <th key={h} className="text-right px-4 py-3 text-xs font-semibold text-[#6B6560] uppercase tracking-wider">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-[#2A2A2A] transition-colors" style={{ borderBottom: '1px solid #333333' }}>
                <td className="px-4 py-3"><div className="flex items-center gap-2"><img src={r.productImg} alt="" className="w-8 h-10 object-cover rounded" /><span className="text-sm text-white truncate max-w-[120px]">{r.product}</span></div></td>
                <td className="px-4 py-3 text-sm text-[#9B938A]">{r.customer}</td>
                <td className="px-4 py-3"><div className="flex items-center gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < r.rating ? 'text-[#C6A77B] fill-[#C6A77B]' : 'text-[#6B6560]'} />)}</div></td>
                <td className="px-4 py-3 text-sm text-[#9B938A] max-w-[200px] truncate">{r.text}</td>
                <td className="px-4 py-3 text-sm text-[#6B6560]">{r.date}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${statusStyles[r.status]}`}>{statusLabels[r.status]}</span></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {r.status !== 'approved' && <button onClick={() => updateStatus(r.id, 'approved')} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(76,175,80,0.15)] text-[#6B6560] hover:text-[#4CAF50]"><Check size={14} /></button>}
                    {r.status !== 'rejected' && <button onClick={() => updateStatus(r.id, 'rejected')} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[rgba(239,83,80,0.15)] text-[#6B6560] hover:text-[#EF5350]"><X size={14} /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
