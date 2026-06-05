import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SectionConfig {
  id: string;
  name: string;
  icon: string;
  visible: boolean;
  fixed: boolean;
}

export interface ThemeState {
  sections: SectionConfig[];
  
  // Header Settings
  header: {
    logoText: string;
    announcementText: string;
    showAnnouncement: boolean;
  };

  // Hero Settings
  hero: {
    title: string;
    subtitle: string;
    badge: string;
    btnText: string;
    btnLink: string;
    image: string;
  };

  // TrustBar Settings
  trust: {
    bg: string;
    badge1: string;
    badge2: string;
    badge3: string;
    badge4: string;
  };

  // Categories Settings
  categories: {
    title: string;
    subtitle: string;
  };

  // BestSellers Settings
  bestsellers: {
    title: string;
    subtitle: string;
    count: number;
  };

  // NewArrivals Settings
  newarrivals: {
    title: string;
    subtitle: string;
    count: number;
  };

  // FeaturedCollection Settings
  collection: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    btnText: string;
    btnLink: string;
  };

  // Gifting Settings
  gifting: {
    badge: string;
    title: string;
    description: string;
    feature1: string;
    feature2: string;
    feature3: string;
    btnText: string;
    image: string;
  };

  // Instagram Settings
  instagram: {
    title: string;
    subtitle: string;
    handle: string;
  };

  // Newsletter Settings
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    btnText: string;
    bg: string;
  };

  // Footer Settings
  footer: {
    description: string;
    email: string;
    phone: string;
    address: string;
    instaUrl: string;
  };

  // Actions
  updateSections: (sections: SectionConfig[]) => void;
  updateHeader: (config: Partial<ThemeState['header']>) => void;
  updateHero: (config: Partial<ThemeState['hero']>) => void;
  updateTrust: (config: Partial<ThemeState['trust']>) => void;
  updateCategories: (config: Partial<ThemeState['categories']>) => void;
  updateBestsellers: (config: Partial<ThemeState['bestsellers']>) => void;
  updateNewarrivals: (config: Partial<ThemeState['newarrivals']>) => void;
  updateCollection: (config: Partial<ThemeState['collection']>) => void;
  updateGifting: (config: Partial<ThemeState['gifting']>) => void;
  updateInstagram: (config: Partial<ThemeState['instagram']>) => void;
  updateNewsletter: (config: Partial<ThemeState['newsletter']>) => void;
  updateFooter: (config: Partial<ThemeState['footer']>) => void;
  resetToDefault: () => void;
}

const defaultSections: SectionConfig[] = [
  { id: 'header', name: 'الهيدر', icon: '🔝', visible: true, fixed: true },
  { id: 'hero', name: 'القسم الرئيسي', icon: '📸', visible: true, fixed: false },
  { id: 'trust', name: 'شريط الثقة', icon: '🛡️', visible: true, fixed: false },
  { id: 'categories', name: 'التصنيفات', icon: '📁', visible: true, fixed: false },
  { id: 'bestsellers', name: 'الأكثر مبيعاً', icon: '⭐', visible: true, fixed: false },
  { id: 'newarrivals', name: 'وصل حديثاً', icon: '✨', visible: true, fixed: false },
  { id: 'collection', name: 'تشكيلة مميزة', icon: '💎', visible: true, fixed: false },
  { id: 'gifting', name: 'الهدايا', icon: '🎁', visible: true, fixed: false },
  { id: 'instagram', name: 'إنستغرام', icon: '📷', visible: true, fixed: false },
  { id: 'newsletter', name: 'النشرة البريدية', icon: '📬', visible: true, fixed: false },
  { id: 'footer', name: 'الفوتر', icon: '⏬', visible: true, fixed: true },
];

const defaultThemeState = {
  sections: defaultSections,
  header: {
    logoText: 'سارالين',
    announcementText: 'سارالين للمجوهرات الفاخرة - توصيل سريع مع تغليف فاخر مجاناً لجميع الطلبات',
    showAnnouncement: true,
  },
  hero: {
    title: 'اكتشفي أناقة لا تُضاهى',
    subtitle: 'مجوهرات وإكسسوارات فاخرة مصممة بلمسة عصرية تناسب ذوقكِ الرفيع. استثمري في جمالكِ مع تشكيلتنا الحصرية.',
    badge: 'تشكيلة جديدة 2025',
    btnText: 'تسوقي الآن',
    btnLink: '/shop',
    image: '/assets/hero-main.jpg',
  },
  trust: {
    bg: '#E7D7C9',
    badge1: 'جودة ممتازة ومكفولة',
    badge2: 'توصيل سريع وآمن',
    badge3: 'دفع آمن 100%',
    badge4: 'دعم عملاء متميز',
  },
  categories: {
    title: 'تصفّحي الفئات الرائجة',
    subtitle: 'مجموعات منسقة بعناية من القطع التي تدوم طويلاً وتضفي بريقاً على حضوركِ',
  },
  bestsellers: {
    title: 'الأكثر مبيعاً',
    subtitle: 'القطع الأكثر شعبية وطلباً من قبل عميلاتنا المتميزات',
    count: 4,
  },
  newarrivals: {
    title: 'وصل حديثاً',
    subtitle: 'أحدث الإضافات والتصاميم الراقية التي وصلت لمتجرنا مؤخراً',
    count: 4,
  },
  collection: {
    title: 'سحر متجدد يليق بكِ',
    subtitle: 'تشكيلة الصيف الراقية',
    description: 'صُنعت هذه المجموعة من صفائح الذهب عيار 18 والفضة النقية ومرصّعة بأحجار الزركون الفاخرة لتمنحكِ جاذبية لا تقاوم طوال اليوم.',
    image: '/assets/insta-3.jpg',
    btnText: 'اكتشفي التشكيلة',
    btnLink: '/shop?category=rings',
  },
  gifting: {
    badge: 'هدية مثالية',
    title: 'دلّلي من تحبين بأفضل الهدايا',
    description: 'اختاري من تشكيلتنا الواسعة من الأطقم والهدايا الفاخرة. كل طلبية تصل مغلّفة بعناية في صندوق هدايا أنيق مع بطاقة تهنئة مخصصة.',
    feature1: 'تغليف فاخر مجاني ومميز',
    feature2: 'بطاقة إهداء مخصصة مجانية',
    feature3: 'توصيل سريع ومؤمن لكافة المدن',
    btnText: 'تصفّحي هدايانا',
    image: '/assets/gifting-lifestyle.jpg',
  },
  instagram: {
    title: 'إطلالات من إنستغرام',
    subtitle: 'شاركينا قصتكِ وتألقكِ عبر وسم سارالين لتظهري في صفحتنا',
    handle: '@Saraline_Pal',
  },
  newsletter: {
    title: 'انضمي لنشرتنا البريدية',
    description: 'احصلي على آخر الأخبار والتحديثات والعروض الحصرية مباشرة إلى بريدكِ الإلكتروني.',
    placeholder: 'بريدكِ الإلكتروني الراقي',
    btnText: 'اشتركي',
    bg: '#F6E1E7',
  },
  footer: {
    description: 'سارالين - علامة تجارية رائدة ومسجلة في تصميم وتجارة المجوهرات والإكسسوارات الفاخرة التي تمنحك الثقة والأناقة في شتى مناسباتكِ السعيدة.',
    email: 'info@saraline.ps',
    phone: '0595123456',
    address: 'فلسطين، رام الله، حي الماصيون',
    instaUrl: 'https://instagram.com/Saraline_Pal',
  },
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      ...defaultThemeState,

      updateSections: (sections) => set({ sections }),
      updateHeader: (config) => set((state) => ({ header: { ...state.header, ...config } })),
      updateHero: (config) => set((state) => ({ hero: { ...state.hero, ...config } })),
      updateTrust: (config) => set((state) => ({ trust: { ...state.trust, ...config } })),
      updateCategories: (config) => set((state) => ({ categories: { ...state.categories, ...config } })),
      updateBestsellers: (config) => set((state) => ({ bestsellers: { ...state.bestsellers, ...config } })),
      updateNewarrivals: (config) => set((state) => ({ newarrivals: { ...state.newarrivals, ...config } })),
      updateCollection: (config) => set((state) => ({ collection: { ...state.collection, ...config } })),
      updateGifting: (config) => set((state) => ({ gifting: { ...state.gifting, ...config } })),
      updateInstagram: (config) => set((state) => ({ instagram: { ...state.instagram, ...config } })),
      updateNewsletter: (config) => set((state) => ({ newsletter: { ...state.newsletter, ...config } })),
      updateFooter: (config) => set((state) => ({ footer: { ...state.footer, ...config } })),
      resetToDefault: () => set(defaultThemeState),
    }),
    {
      name: 'saraline-theme-storage',
    }
  )
);
