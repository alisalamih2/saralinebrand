export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  price: number;
  salePrice: number | null;
  image: string;
  images: string[];
  description: string;
  shortDescription: string;
  sku: string;
  stock: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  variants?: { name: string; options: string[] }[];
  specs?: { label: string; value: string }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  banner: string;
  description: string;
  subcategories: { id: string; name: string; slug: string }[];
  productCount: number;
}

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'الإكسسوارات',
    slug: 'accessories',
    image: '/assets/category-accessories.jpg',
    banner: '/assets/category-accessories.jpg',
    description: 'مجموعة فاخرة من الإكسسوارات النسائية',
    subcategories: [
      { id: 'c1-1', name: 'أساور', slug: 'bracelets' },
      { id: 'c1-2', name: 'حلق', slug: 'earrings' },
      { id: 'c1-3', name: 'سناسل', slug: 'necklaces' },
      { id: 'c1-4', name: 'خواتم', slug: 'rings' },
    ],
    productCount: 24,
  },
  {
    id: 'c2',
    name: 'الساعات',
    slug: 'watches',
    image: '/assets/category-watches.jpg',
    banner: '/assets/category-watches.jpg',
    description: 'ساعات أنيقة بأجود الخامات',
    subcategories: [
      { id: 'c2-1', name: 'ساعات صبايا', slug: 'ladies-watches' },
      { id: 'c2-2', name: 'ساعات ماركات', slug: 'brand-watches' },
    ],
    productCount: 18,
  },
  {
    id: 'c3',
    name: 'الشنط',
    slug: 'bags',
    image: '/assets/category-bags.jpg',
    banner: '/assets/category-bags.jpg',
    description: 'شنط أنيقة لكل المناسبات',
    subcategories: [
      { id: 'c3-1', name: 'شنط صبايا', slug: 'ladies-bags' },
      { id: 'c3-2', name: 'شنط ماركات', slug: 'brand-bags' },
    ],
    productCount: 12,
  },
  {
    id: 'c4',
    name: 'الأطقم',
    slug: 'sets',
    image: '/assets/category-sets.jpg',
    banner: '/assets/category-sets.jpg',
    description: 'أطقم متكاملة وهدايا فاخرة',
    subcategories: [
      { id: 'c4-1', name: 'أطقم ساعات', slug: 'watch-sets' },
      { id: 'c4-2', name: 'أطقم إكسسوارات', slug: 'accessory-sets' },
      { id: 'c4-3', name: 'أطقم هدايا', slug: 'gift-sets' },
    ],
    productCount: 15,
  },
  {
    id: 'c5',
    name: 'المجات',
    slug: 'mugs',
    image: '/assets/category-mugs.jpg',
    banner: '/assets/category-mugs.jpg',
    description: 'مجات فاخرة بتصاميم أنيقة',
    subcategories: [],
    productCount: 8,
  },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'سوار ذهبي سلسلة دقيق',
    slug: 'gold-chain-bracelet',
    category: 'accessories',
    subcategory: 'bracelets',
    price: 85,
    salePrice: null,
    image: '/assets/product-1.jpg',
    images: ['/assets/product-1.jpg'],
    description: 'سوار ذهبي أنيق مصنوع من سلسلة دقيقة مع تعليقة دائرية صغيرة. تصميم كلاسيكي يناسب جميع المناسبات ويمكن ارتداؤه بمفرده أو مع أساور أخرى.',
    shortDescription: 'سوار ذهبي أنيق بتصميم كلاسيكي',
    sku: 'SL-BR-001',
    stock: 15,
    rating: 4.8,
    reviewCount: 12,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'p2',
    name: 'ساعة روز جولد جلد',
    slug: 'rose-gold-leather-watch',
    category: 'watches',
    subcategory: 'ladies-watches',
    price: 320,
    salePrice: 280,
    image: '/assets/product-2.jpg',
    images: ['/assets/product-2.jpg'],
    description: 'ساعة أنيقة بلون روز جولد مع حزام جلدي بني. مينا أبيض نظيف مع عقارب ذهبية روز. حركة كوارتز سويسرية دقيقة.',
    shortDescription: 'ساعة روز جولد أنيقة بحزام جلدي',
    sku: 'SL-WT-001',
    stock: 8,
    rating: 4.9,
    reviewCount: 24,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'p3',
    name: 'شنطة كروس كريم مبطن',
    slug: 'cream-quilted-crossbody',
    category: 'bags',
    subcategory: 'ladies-bags',
    price: 245,
    salePrice: null,
    image: '/assets/product-3.jpg',
    images: ['/assets/product-3.jpg'],
    description: 'شنطة كروس بودي مبطنة باللون الكريم مع سلسلة ذهبية. تصميم أنيق يناسب العمل والمناسبات. جيب داخلي متعدد التقسيمات.',
    shortDescription: 'شنطة كروس بودي مبطنة أنيقة',
    sku: 'SL-BG-001',
    stock: 6,
    rating: 4.7,
    reviewCount: 18,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
  },
  {
    id: 'p4',
    name: 'طقم خواتم ذهبية 3 قطع',
    slug: 'gold-rings-set-3',
    category: 'accessories',
    subcategory: 'rings',
    price: 175,
    salePrice: 145,
    image: '/assets/product-4.jpg',
    images: ['/assets/product-4.jpg'],
    description: 'طقم يتكون من ثلاث خواتم ذهبية بتصاميم مختلفة: خاتم سادة، خاتم بحجر صغير، وخاتم ملتوي. يمكن ارتداؤها معاً أو بشكل منفصل.',
    shortDescription: 'طقم 3 خواتم ذهبية بتصاميم مميزة',
    sku: 'SL-RG-001',
    stock: 20,
    rating: 4.6,
    reviewCount: 15,
    isNew: true,
    isBestSeller: true,
    isFeatured: false,
  },
  {
    id: 'p5',
    name: 'مج وردي بزخرفة ذهبية',
    slug: 'pink-gold-mug',
    category: 'mugs',
    subcategory: '',
    price: 65,
    salePrice: null,
    image: '/assets/product-5.jpg',
    images: ['/assets/product-5.jpg'],
    description: 'مج سيراميك وردي فاتح بزخرفة ذهبية على الحافة واليد. سعة 350 مل. مناسب للشاي والقهوة.',
    shortDescription: 'مج سيراميك وردي بزخرفة ذهبية',
    sku: 'SL-MG-001',
    stock: 25,
    rating: 4.5,
    reviewCount: 8,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'p6',
    name: 'حلق لؤلؤ بريول ذهبي',
    slug: 'pearl-drop-gold-earrings',
    category: 'accessories',
    subcategory: 'earrings',
    price: 120,
    salePrice: null,
    image: '/assets/product-6.jpg',
    images: ['/assets/product-6.jpg'],
    description: 'حلق متدلي بلؤلؤة بيضاء أصلية مع خطاف ذهبي. تصميم أنيق يناسب السهرات والمناسبات الخاصة.',
    shortDescription: 'حلق لؤلؤ متدلي بخطاف ذهبي',
    sku: 'SL-ER-001',
    stock: 12,
    rating: 4.9,
    reviewCount: 22,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'p7',
    name: 'أسورة ذهبية منقوشة',
    slug: 'engraved-gold-bangle',
    category: 'accessories',
    subcategory: 'bracelets',
    price: 195,
    salePrice: null,
    image: '/assets/product-7.jpg',
    images: ['/assets/product-7.jpg'],
    description: 'أسورة ذهبية عريضة بنقوش زهرية دقيقة. تصميم تقليدي بلمسة عصرية. قابلة للفتح من الخلف لسهولة الارتداء.',
    shortDescription: 'أسورة ذهبية منقوشة بتصميم فريد',
    sku: 'SL-BR-002',
    stock: 7,
    rating: 4.8,
    reviewCount: 10,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
  },
  {
    id: 'p8',
    name: 'محفظة بطاقات وردي بسحاب',
    slug: 'pink-card-holder-zip',
    category: 'bags',
    subcategory: 'ladies-bags',
    price: 95,
    salePrice: 75,
    image: '/assets/product-8.jpg',
    images: ['/assets/product-8.jpg'],
    description: 'محفظة صغيرة لحفظ البطاقات باللون الوردي مع سحاب ذهبي. جلد صناعي عالي الجودة. تحتوي على 4 فتحات للبطاقات.',
    shortDescription: 'محفظة بطاقات وردي بسحاب ذهبي',
    sku: 'SL-BG-002',
    stock: 18,
    rating: 4.4,
    reviewCount: 6,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'p9',
    name: 'عقد ذهبي متعدد الطبقات',
    slug: 'layered-gold-necklace',
    category: 'accessories',
    subcategory: 'necklaces',
    price: 150,
    salePrice: null,
    image: '/assets/insta-1.jpg',
    images: ['/assets/insta-1.jpg'],
    description: 'عقد ذهبي متعدد الطبقات بتصميم عصري. يتكون من 3 سلاسل بأطوال مختلفة مع تعليقات هلال وشمس.',
    shortDescription: 'عقد ذهبي متعدد الطبقات',
    sku: 'SL-NK-001',
    stock: 10,
    rating: 4.7,
    reviewCount: 14,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
  },
  {
    id: 'p10',
    name: 'طقم ساعة وسوار هدية',
    slug: 'watch-bracelet-gift-set',
    category: 'sets',
    subcategory: 'gift-sets',
    price: 450,
    salePrice: 380,
    image: '/assets/category-sets.jpg',
    images: ['/assets/category-sets.jpg'],
    description: 'طقم هدية فاخر يتضمن ساعة روز جولد وسوار ذهبي متدلي. يأتي في صندوق هدايا أنيق مع بطاقة تهنئة.',
    shortDescription: 'طقم هدية فاخر: ساعة + سوار',
    sku: 'SL-GS-001',
    stock: 5,
    rating: 4.9,
    reviewCount: 30,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'p11',
    name: 'ساعة صبايا روز جولد',
    slug: 'ladies-rose-gold-watch',
    category: 'watches',
    subcategory: 'ladies-watches',
    price: 280,
    salePrice: null,
    image: '/assets/insta-3.jpg',
    images: ['/assets/insta-3.jpg'],
    description: 'ساعة نسائية أنيقة بلون روز جولد بمينا بيج. حزام معدني شبكي. مقاومة للماء حتى 30 متر.',
    shortDescription: 'ساعة نسائية روز جولد أنيقة',
    sku: 'SL-WT-002',
    stock: 9,
    rating: 4.6,
    reviewCount: 11,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'p12',
    name: 'شنطة صغيرة بيج بسلسلة',
    slug: 'beige-chain-mini-bag',
    category: 'bags',
    subcategory: 'ladies-bags',
    price: 185,
    salePrice: null,
    image: '/assets/insta-4.jpg',
    images: ['/assets/insta-4.jpg'],
    description: 'شنطة صغيرة باللون البيج مع قفل ذهبي وسلسلة كتف. جلد ناعم. مناسبة للسهرات والمناسبات.',
    shortDescription: 'شنطة صغيرة بيج أنيقة',
    sku: 'SL-BG-003',
    stock: 4,
    rating: 4.8,
    reviewCount: 16,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
];

export const shippingRegions = [
  { id: 'west-bank', name: 'الضفة الغربية', cost: 20 },
  { id: 'jerusalem', name: 'القدس', cost: 30 },
  { id: 'inside', name: 'الداخل (48)', cost: 70 },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((p) => p.category === categorySlug);
};

export const getBestSellers = (): Product[] => {
  return products.filter((p) => p.isBestSeller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter((p) => p.isNew);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.isFeatured);
};

export const getRelatedProducts = (productId: string): Product[] => {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];
  return products
    .filter((p) => p.category === product.category && p.id !== productId)
    .slice(0, 4);
};
