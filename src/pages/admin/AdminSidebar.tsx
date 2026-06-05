import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ClipboardList, Package, FolderOpen, Image,
  Star, Users, Tag, Palette, Settings, LogOut, ChevronRight, ChevronLeft,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUIStore } from '@/stores/useUIStore';

const navGroups = [
  {
    items: [
      { icon: LayoutDashboard, label: 'لوحة التحكم', href: '/admin' },
      { icon: ClipboardList, label: 'الطلبات', href: '/admin/orders' },
      { icon: Package, label: 'المنتجات', href: '/admin/products' },
      { icon: FolderOpen, label: 'الفئات', href: '/admin/categories' },
      { icon: Image, label: 'مكتبة الوسائط', href: '/admin/media' },
    ],
  },
  {
    items: [
      { icon: Star, label: 'المراجعات', href: '/admin/reviews' },
      { icon: Users, label: 'العملاء', href: '/admin/customers' },
      { icon: Tag, label: 'الخصومات', href: '/admin/discounts' },
    ],
  },
  {
    items: [
      { icon: Palette, label: 'المظهر', href: '/admin/theme' },
      { icon: Settings, label: 'الإعدادات', href: '/admin/settings' },
    ],
  },
];

export default function AdminSidebar() {
  const location = useLocation();
  const { logout } = useAuthStore();
  const isCollapsed = useUIStore((s) => s.isAdminSidebarCollapsed);
  const toggleSidebar = useUIStore((s) => s.toggleAdminSidebar);

  const isActive = (href: string) => {
    if (href === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(href);
  };

  return (
    <aside
      className="fixed right-0 top-0 h-screen z-40 flex flex-col transition-all duration-300 border-l"
      style={{
        width: isCollapsed ? 64 : 260,
        background: '#111111',
        borderColor: '#333333',
      }}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b shrink-0" style={{ borderColor: '#333333' }}>
        <Link to="/admin" className="font-display text-lg font-semibold text-[#C6A77B] truncate">
          {isCollapsed ? 'S' : 'Saraline'}
        </Link>
        <button
          onClick={toggleSidebar}
          className="mr-auto w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A2A2A] transition-colors"
        >
          {isCollapsed ? <ChevronLeft size={16} className="text-[#9B938A]" /> : <ChevronRight size={16} className="text-[#9B938A]" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4">
        {navGroups.map((group, gi) => (
          <div key={gi} className={gi > 0 ? 'mt-4 pt-4 border-t' : ''} style={{ borderColor: '#333333' }}>
            {group.items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-5 py-3 transition-all ${
                  isActive(item.href)
                    ? 'text-white font-medium'
                    : 'text-[#9B938A] hover:text-white hover:bg-[#2A2A2A]'
                }`}
                style={isActive(item.href) ? { background: '#1E1E1E', borderRight: '3px solid #C6A77B' } : {}}
              >
                <item.icon size={20} className={isActive(item.href) ? 'text-[#C6A77B]' : 'text-[#6B6560]'} />
                {!isCollapsed && <span className="text-sm truncate">{item.label}</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t shrink-0" style={{ borderColor: '#333333' }}>
        <button
          onClick={logout}
          className={`flex items-center gap-3 text-[#EF5350] hover:bg-[rgba(239,83,80,0.1)] rounded-lg transition-colors ${
            isCollapsed ? 'justify-center w-10 h-10 mx-auto' : 'px-4 py-2 w-full'
          }`}
        >
          <LogOut size={18} />
          {!isCollapsed && <span className="text-sm">تسجيل خروج</span>}
        </button>
      </div>
    </aside>
  );
}
