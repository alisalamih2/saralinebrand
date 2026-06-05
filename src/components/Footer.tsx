import { Link } from 'react-router-dom';
import { Instagram, Phone } from 'lucide-react';
import { useUIStore } from '@/stores/useUIStore';
import { useThemeStore } from '@/stores/useThemeStore';

const quickLinks = [
  { label: 'من نحن', href: '/about' },
  { label: 'اتصل بنا', href: '/contact' },
  { label: 'الشحن والتوصيل', href: '/shipping' },
  { label: 'سياسة الإرجاع', href: '/returns' },
  { label: 'الأسئلة الشائعة', href: '/faq' },
];

const categoryLinks = [
  { label: 'الإكسسوارات', href: '/shop?category=accessories' },
  { label: 'الساعات', href: '/shop?category=watches' },
  { label: 'الشنط', href: '/shop?category=bags' },
  { label: 'الأطقم', href: '/shop?category=sets' },
  { label: 'المجات', href: '/shop?category=mugs' },
];

export default function Footer() {
  const { logoImage } = useUIStore();
  const themeConfig = useThemeStore();
  const footerConfig = themeConfig.footer;
  const headerConfig = themeConfig.header;

  const cleanInsta = (footerConfig.instaUrl || 'https://instagram.com/Saraline_Pal');
  const cleanPhoneLink = `https://wa.me/${(footerConfig.phone || '0595123456').replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-[#E7D7C9] border-t border-[#E7D7C9]">
      <div className="container-saraline py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-2xl font-bold text-[#171717] flex items-center gap-2">
              {logoImage ? (
                <img src={logoImage} alt={headerConfig.logoText} className="h-8 max-h-8 w-auto object-contain" referrerPolicy="no-referrer" />
              ) : (
                headerConfig.logoText
              )}
            </Link>
            <p className="mt-3 text-sm text-[#9B938A] leading-relaxed select-none">
              {footerConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={cleanInsta}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B938A] hover:text-[#C6A77B] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={cleanPhoneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B938A] hover:text-[#C6A77B] transition-colors"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#171717] mb-5 text-base">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#9B938A] hover:text-[#C6A77B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-[#171717] mb-5 text-base">الفئات</h4>
            <ul className="space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#9B938A] hover:text-[#C6A77B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#171717] mb-5 text-base">تواصل معنا</h4>
            <div className="space-y-3 text-sm text-[#9B938A]">
              <p>البريد الإلكتروني: {footerConfig.email}</p>
              <p>الهاتف/واتساب: {footerConfig.phone}</p>
              <p>الموقع: {footerConfig.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#D4C4B6] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9B938A]">
            © {new Date().getFullYear()} {headerConfig.logoText}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-3 opacity-50">
            <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
              <rect width="32" height="20" rx="3" fill="#1A1F71"/>
              <path d="M12.5 15L14.5 5H17L15 15H12.5Z" fill="white"/>
              <path d="M21.5 5.2C20.8 4.9 19.7 4.7 18.5 5.2L17 15H19L21.5 5.2Z" fill="white"/>
            </svg>
            <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
              <rect width="32" height="20" rx="3" fill="#EB001B"/>
              <circle cx="12" cy="10" r="6" fill="#EB001B"/>
              <circle cx="20" cy="10" r="6" fill="#F79E1B"/>
              <path d="M16 6C17.2 7 18 8.5 18 10C18 11.5 17.2 13 16 14" stroke="#FF5F00" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}

