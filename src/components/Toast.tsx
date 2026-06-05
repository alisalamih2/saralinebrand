import { useUIStore } from '@/stores/useUIStore';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function Toast() {
  const toasts = useUIStore((s) => s.toasts);
  const removeToast = useUIStore((s) => s.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[400] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-5 py-3.5 rounded-lg shadow-[0_8px_32px_rgba(23,23,23,0.1)] text-white text-sm font-medium min-w-[280px]`}
          style={{
            backgroundColor: '#171717',
            animation: 'toastIn 0.3s ease forwards',
          }}
        >
          <style>{`
            @keyframes toastIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          {toast.type === 'success' && <CheckCircle size={18} className="text-[#4CAF50] shrink-0" />}
          {toast.type === 'error' && <AlertCircle size={18} className="text-[#EF5350] shrink-0" />}
          {toast.type === 'info' && <Info size={18} className="text-[#C6A77B] shrink-0" />}
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="mr-auto text-white/60 hover:text-white text-xs"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
