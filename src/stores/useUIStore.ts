import { create } from 'zustand';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  toasts: Toast[];
  isAdminSidebarCollapsed: boolean;
  logoText: string;
  logoImage: string;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleSearch: () => void;
  closeSearch: () => void;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  toggleAdminSidebar: () => void;
  updateLogoSettings: (text: string, image: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  toasts: [],
  isAdminSidebarCollapsed: false,
  logoText: localStorage.getItem('sl_logo_text') || 'Saraline',
  logoImage: localStorage.getItem('sl_logo_image') || '',
  toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleSearch: () => set((s) => ({ isSearchOpen: !s.isSearchOpen })),
  closeSearch: () => set({ isSearchOpen: false }),
  addToast: (message, type = 'success') =>
    set((s) => {
      const id = Date.now().toString();
      setTimeout(() => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
      }, 4000);
      return { toasts: [...s.toasts, { id, message, type }] };
    }),
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  toggleAdminSidebar: () => set((s) => ({ isAdminSidebarCollapsed: !s.isAdminSidebarCollapsed })),
  updateLogoSettings: (text, image) => {
    localStorage.setItem('sl_logo_text', text);
    localStorage.setItem('sl_logo_image', image);
    set({ logoText: text, logoImage: image });
  },
}));
