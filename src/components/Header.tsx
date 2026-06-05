import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCartStore } from '@/stores/useCartStore';
import { useWishlistStore } from '@/stores/useWishlistStore';
import { useUIStore } from '@/stores/useUIStore';
import { useThemeStore } from '@/stores/useThemeStore';

const navLinks = [
  { label: 'تسوق', href: '/shop' },
  { label: 'تشكيلات', href: '/collections' },
  { label: 'وصل حديثاً', href: '/shop?sort=new' },
  { label: 'الأكثر مبيعاً', href: '/shop?sort=bestseller' },
  { label: 'عن سارالاين', href: '/about' },
  { label: 'اتصل بنا', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const toggleCart = useCartStore((s) => s.toggleDrawer);
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, toggleSearch, logoImage } = useUIStore();
  const headerConfig = useThemeStore((s) => s.header);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname, closeMobileMenu]);

  const hasAnnouncement = headerConfig.showAnnouncement && headerConfig.announcementText;

  return (
    <>
      {hasAnnouncement && (
        <div
          className="fixed top-0 left-0 right-0 bg-[#E7D7C9] text-[#171717] text-xs font-medium py-2 px-4 text-center z-50 select-none overflow-hidden whitespace-nowrap text-ellipsis"
          style={{ height: 36 }}
        >
          {headerConfig.announcementText}
        </div>
      )}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F6]/92 backdrop-blur-xl border-b border-[#F0EBE6]'
            : 'bg-transparent'
        }`}
        style={{
          top: hasAnnouncement ? 36 : 0,
          height: 72,
        }}
      >
        <div className="container-saraline h-full flex items-center justify-between">
          {/* Right side - Logo */}
          <Link to="/" className="font-display text-2xl font-bold tracking-wide text-[#171717] hover:text-[#C6A77B] transition-colors flex items-center gap-2">
            {logoImage ? (
              <img src={logoImage} alt={headerConfig.logoText} className="h-8 max-h-8 w-auto object-contain" referrerPolicy="no-referrer" />
            ) : (
              headerConfig.logoText
            )}
          </Link>

          {/* Center - Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative text-sm font-medium text-[#9B938A] hover:text-[#C6A77B] transition-colors duration-300 group py-1"
              >
                {link.label}
                <span className="absolute bottom-0 right-0 w-0 h-[1.5px] bg-[#C6A77B] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Left side - Icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSearch}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors text-[#171717]"
              aria-label="بحث"
            >
              <Search size={20} />
            </button>
            <Link
              to="/wishlist"
              className="relative w-10 h-10 hidden sm:flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors text-[#171717]"
              aria-label="المفضلة"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-[18px] h-[18px] bg-[#C6A77B] text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/account"
              className="w-10 h-10 hidden sm:flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors text-[#171717]"
              aria-label="الحساب"
            >
              <User size={20} />
            </Link>
            <button
              onClick={toggleCart}
              className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors text-[#171717]"
              aria-label="السلة"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-[18px] h-[18px] bg-[#C6A77B] text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F0EBE6] transition-colors text-[#171717]"
              aria-label="القائمة"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={closeMobileMenu}
          />
          <div
            className="absolute right-0 bottom-0 w-full max-w-sm bg-[#FAF8F6] shadow-xl overflow-y-auto"
            style={{ top: hasAnnouncement ? 108 : 72 }}
          >
            <nav className="flex flex-col p-6 pt-8">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="py-4 text-lg font-display font-medium text-[#171717] border-b border-[#F0EBE6] hover:text-[#C6A77B] transition-colors"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-6 flex items-center gap-4">
                <Link to="/wishlist" className="flex items-center gap-2 text-[#9B938A] hover:text-[#C6A77B]">
                  <Heart size={18} />
                  <span>المفضلة</span>
                </Link>
                <Link to="/account" className="flex items-center gap-2 text-[#9B938A] hover:text-[#C6A77B]">
                  <User size={18} />
                  <span>حسابي</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

