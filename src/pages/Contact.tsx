import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { useUIStore } from '@/stores/useUIStore';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'general', message: '' });
  const addToast = useUIStore((s) => s.addToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('تم إرسال رسالتكِ بنجاح');
    setFormData({ name: '', email: '', subject: 'general', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center mb-4">تواصلي معنا</h1>
        <p className="text-[#9B938A] text-center max-w-lg mx-auto">نحن هنا لمساعدتكِ. لا تترددي في التواصل معنا</p>

        <div className="flex flex-col lg:flex-row gap-12 mt-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#171717] block mb-1.5">الاسم *</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B]" />
              </div>
              <div>
                <label className="text-sm font-medium text-[#171717] block mb-1.5">البريد الإلكتروني *</label>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B]" />
              </div>
              <div>
                <label className="text-sm font-medium text-[#171717] block mb-1.5">الموضوع</label>
                <select value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] bg-white">
                  <option value="general">استفسار عام</option>
                  <option value="product">طلب منتج</option>
                  <option value="complaint">شكوى</option>
                  <option value="suggestion">اقتراح</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-[#171717] block mb-1.5">الرسالة *</label>
                <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-[#F0EBE6] rounded-lg outline-none focus:border-[#C6A77B] resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full">إرسال</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-[#E7D7C9] rounded-xl p-8 space-y-6">
              {[
                { icon: Mail, text: 'info@saraline.ps' },
                { icon: Phone, text: '+970 599 123 456' },
                { icon: MapPin, text: 'فلسطين' },
                { icon: Clock, text: 'الأحد–الخميس: 9:00–18:00' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon size={18} className="text-[#C6A77B] shrink-0" />
                  <span className="text-sm text-[#171717]">{item.text}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-[#D4C4B6] flex items-center gap-4">
                <a href="https://instagram.com/saraline.ps" target="_blank" rel="noopener noreferrer" className="text-[#9B938A] hover:text-[#C6A77B] transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
