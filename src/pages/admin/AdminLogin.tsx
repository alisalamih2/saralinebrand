import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUIStore } from '@/stores/useUIStore';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const addToast = useUIStore((s) => s.addToast);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: loginError } = await login(email, password);

      if (loginError) {
        setError(loginError === 'Invalid login credentials' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : loginError);
        setLoading(false);
        return;
      }

      // Check if user is admin
      const isUserAdmin = useAuthStore.getState().isAdmin;

      if (isUserAdmin) {
        addToast('تم تسجيل الدخول بنجاح');
        navigate('/admin');
      } else {
        await useAuthStore.getState().logout();
        setError('عذراً، هذا الحساب ليس لديه صلاحيات المدير للوصول للوحة التحكم');
      }
    } catch (err: any) {
      setError(err.message || 'حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{ background: '#171717' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(198,167,123,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'url(/assets/admin-login-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div
        className="relative w-full max-w-[420px] mx-4 p-10 rounded-xl"
        style={{
          background: '#1E1E1E',
          border: '1px solid #333333',
          boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
        }}
      >
        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-[#C6A77B]">Saraline</h1>
          <p className="text-sm text-[#9B938A] mt-1">لوحة التحكم</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg text-sm text-[#EF5350] bg-[rgba(239,83,80,0.1)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-[#9B938A] block mb-1.5">البريد الإلكتروني</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@saraline.ps"
              autoComplete="off"
              className="w-full px-4 py-3 rounded-lg text-white outline-none transition-all"
              style={{
                background: '#171717',
                border: '1px solid #333333',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#C6A77B')}
              onBlur={(e) => (e.target.style.borderColor = '#333333')}
              required
            />
          </div>
          <div>
            <label className="text-sm text-[#9B938A] block mb-1.5">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="off"
              className="w-full px-4 py-3 rounded-lg text-white outline-none transition-all"
              style={{
                background: '#171717',
                border: '1px solid #333333',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#C6A77B')}
              onBlur={(e) => (e.target.style.borderColor = '#333333')}
              required
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-[#C6A77B]" />
            <span className="text-sm text-[#9B938A]">تذكرني</span>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-[#171717] transition-all hover:opacity-90 disabled:opacity-60"
            style={{ background: '#C6A77B' }}
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-[#171717] border-t-transparent rounded-full animate-spin" />
            ) : (
              'تسجيل الدخول'
            )}
          </button>
        </form>


      </div>
    </div>
  );
}
