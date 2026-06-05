-- =========================================================================
-- SARA-LINE SUPABASE DATABASE SCHEMA & INITIAL DATA SEED
-- =========================================================================
-- نسخ هذا الملف ولصقه في محرر SQL (SQL Editor) في لوحة تحكم Supabase
-- لتأسيس الجداول والحماية والبيانات الافتراضية.

-- 1. جدول الملفات الشخصية والمستخدمين (profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  email TEXT,
  phone TEXT,
  role TEXT DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. جدول الفئات (categories)
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  image TEXT,
  banner TEXT,
  description TEXT,
  subcategories JSONB DEFAULT '[]'::jsonb,
  product_count INT DEFAULT 0
);

-- 3. جدول المنتجات (products)
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT,
  subcategory TEXT,
  price NUMERIC NOT NULL,
  sale_price NUMERIC,
  image TEXT,
  images TEXT[] DEFAULT '{}',
  description TEXT,
  short_description TEXT,
  sku TEXT,
  stock INT DEFAULT 0,
  rating NUMERIC DEFAULT 5,
  review_count INT DEFAULT 0,
  is_new BOOLEAN DEFAULT true,
  is_bestseller BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  variants JSONB DEFAULT '[]'::jsonb,
  specs JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 4. جدول الطلبات (orders)
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  status TEXT DEFAULT 'pending',
  items JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 5. جدول الكوبونات (discounts)
CREATE TABLE IF NOT EXISTS public.discounts (
  id BIGINT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,
  value NUMERIC NOT NULL,
  min_order NUMERIC DEFAULT 0,
  limit_count INT DEFAULT 0,
  expiry TEXT,
  status TEXT DEFAULT 'active',
  usage INT DEFAULT 0
);

-- 6. جدول التقييمات (reviews)
CREATE TABLE IF NOT EXISTS public.reviews (
  id BIGINT PRIMARY KEY,
  product TEXT NOT NULL,
  product_img TEXT,
  customer TEXT NOT NULL,
  rating INT NOT NULL,
  text TEXT,
  date TEXT,
  status TEXT DEFAULT 'pending'
);

-- 7. جدول الوسائط (media)
CREATE TABLE IF NOT EXISTS public.media (
  id BIGINT PRIMARY KEY,
  name TEXT NOT NULL,
  folder TEXT NOT NULL,
  size TEXT,
  url TEXT NOT NULL
);

-- =========================================================================
-- تفعيل سياسات الحماية و RLS (Row Level Security)
-- =========================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.discounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;

-- سياسات Profiles
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- سياسات الفئات والمنتجات والتقييمات (الجميع يرى، الإدارة تعدل)
CREATE POLICY "Allow public read-only access to categories" ON public.categories
  FOR SELECT USING (true);
CREATE POLICY "Allow admin full access to categories" ON public.categories
  ALL USING (EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Allow public read-only access to products" ON public.products
  FOR SELECT USING (true);
CREATE POLICY "Allow admin full access to products" ON public.products
  ALL USING (EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Allow public read-only access to reviews" ON public.reviews
  FOR SELECT USING (true);
CREATE POLICY "Allow everyone to insert reviews" ON public.reviews
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin full access to reviews" ON public.reviews
  ALL USING (EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- سياسات الطلبات والكوبونات والوسائط
CREATE POLICY "Allow everyone to insert orders" ON public.orders
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow users to view their own orders or admin full access" ON public.orders
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Allow public read-only access to discounts" ON public.discounts
  FOR SELECT USING (true);
CREATE POLICY "Allow admin full access to discounts" ON public.discounts
  ALL USING (EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Allow public read-only access to media" ON public.media
  FOR SELECT USING (true);
CREATE POLICY "Allow admin full access to media" ON public.media
  ALL USING (EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- =========================================================================
-- دالة وزناد (Trigger) لإنشاء الحساب في Profiles تلقائياً بعد التسجيل
-- =========================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, phone, role)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', 'مستخدم جديد'),
    new.email,
    COALESCE(new.raw_user_meta_data->>'phone', ''),
    'customer'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================================================
-- إدخال البيانات الافتراضية التجريبية (Seeding initial data)
-- =========================================================================

-- الفئات الافتراضية
INSERT INTO public.categories (id, name, slug, image, banner, description, subcategories, product_count) VALUES
('c1', 'الإكسسوارات', 'accessories', '/assets/category-accessories.jpg', '/assets/category-accessories.jpg', 'مجموعة فاخرة من الإكسسوارات النسائية', '[{"id": "c1-1", "name": "اساور", "slug": "bracelets"}, {"id": "c1-2", "name": "اقراط", "slug": "earrings"}, {"id": "c1-3", "name": "قلائد", "slug": "necklaces"}, {"id": "c1-4", "name": "خواتم", "slug": "rings"}]'::jsonb, 24),
('c2', 'الساعات', 'watches', '/assets/category-watches.jpg', '/assets/category-watches.jpg', 'ساعات أنيقة بأجود الخامات', '[{"id": "c2-1", "name": "ساعات صبايا", "slug": "ladies-watches"}, {"id": "c2-2", "name": "ساعات ماركة", "slug": "brand-watches"}]'::jsonb, 18),
('c3', 'الشنط', 'bags', '/assets/category-bags.jpg', '/assets/category-bags.jpg', 'شنط أنيقة لكل المناسبات', '[{"id": "c3-1", "name": "شنط صبايا", "slug": "ladies-bags"}, {"id": "c3-2", "name": "شنط ماركة", "slug": "brand-bags"}]'::jsonb, 12),
('c4', 'الأطقم', 'sets', '/assets/category-sets.jpg', '/assets/category-sets.jpg', 'أطقم متكاملة وهدايا فاخرة', '[{"id": "c4-1", "name": "أطقم ساعات", "slug": "watch-sets"}, {"id": "c4-2", "name": "أطقم إكسسوارات", "slug": "accessory-sets"}, {"id": "c4-3", "name": "أطقم هدايا", "slug": "gift-sets"}]'::jsonb, 15),
('c5', 'المجات', 'mugs', '/assets/category-mugs.jpg', '/assets/category-mugs.jpg', 'مجات فاخرة بتصاميم أنيقة', '[]'::jsonb, 8)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  subcategories = EXCLUDED.subcategories;

-- المنتجات الافتراضية
INSERT INTO public.products (id, name, slug, category, subcategory, price, sale_price, image, images, description, short_description, sku, stock, rating, review_count, is_new, is_bestseller, is_featured, variants, specs) VALUES
('p1', 'سوار ذهبي سلسلة دقيق', 'gold-chain-bracelet', 'accessories', 'bracelets', 85, NULL, '/assets/product-1.jpg', '{"/assets/product-1.jpg"}', 'سوار ذهبي أنيق مصنوع من سلسلة دقيقة مع تعليقة دائرية صغيرة. تصميم كلاسيكي يناسب جميع المناسبات ويمكن ارتداؤه بمفرده أو مع أساور أخرى.', 'سوار ذهبي أنيق بتصميم كلاسيكي', 'SL-BR-001', 15, 4.8, 12, false, true, true, '[]'::jsonb, '[]'::jsonb),
('p2', 'ساعة روز جولد جلد', 'rose-gold-leather-watch', 'watches', 'ladies-watches', 320, 280, '/assets/product-2.jpg', '{"/assets/product-2.jpg"}', 'ساعة أنيقة بلون روز جولد مع حزام جلدي بني. مينا أبيض نظيف مع عقارب ذهبية روز. حركة كوارتز سويسرية دقيقة.', 'ساعة روز جولد أنيقة بحزام جلدي', 'SL-WT-001', 8, 4.9, 24, false, true, true, '[]'::jsonb, '[]'::jsonb),
('p3', 'شنطة كروس كريم مبطن', 'cream-quilted-crossbody', 'bags', 'ladies-bags', 245, NULL, '/assets/product-3.jpg', '{"/assets/product-3.jpg"}', 'شنطة كروس بودي مبطنة باللون الكريم مع سلسلة ذهبية. تصميم أنيق يناسب العمل والمناسبات. جيب داخلي متعدد التقسيمات.', 'شنطة كروس بودي مبطنة أنيقة', 'SL-BG-001', 6, 4.7, 18, true, false, true, '[]'::jsonb, '[]'::jsonb),
('p4', 'طقم خواتم ذهبية 3 قطع', 'gold-rings-set-3', 'accessories', 'rings', 175, 145, '/assets/product-4.jpg', '{"/assets/product-4.jpg"}', 'طقم يتكون من ثلاث خواتم ذهبية بتصاميم مختلفة: خاتم سادة، خاتم بحجر صغير، وخاتم ملتوي. يمكن ارتداؤها معاً أو بشكل منفصل.', 'طقم 3 خواتم ذهبية بتصاميم مميزة', 'SL-RG-001', 20, 4.6, 15, true, true, false, '[]'::jsonb, '[]'::jsonb),
('p5', 'مج وردي بزخرفة ذهبية', 'pink-gold-mug', 'mugs', '', 65, NULL, '/assets/product-5.jpg', '{"/assets/product-5.jpg"}', 'مج سيراميك وردي فاتح بزخرفة ذهبية على الحافة واليد. سعة 350 مل. مناسب للشاي والقهوة.', 'مج سيراميك وردي بزخرفة ذهبية', 'SL-MG-001', 25, 4.5, 8, true, false, false, '[]'::jsonb, '[]'::jsonb),
('p6', 'حلق لؤلؤ بريول ذهبي', 'pearl-drop-gold-earrings', 'accessories', 'earrings', 120, NULL, '/assets/product-6.jpg', '{"/assets/product-6.jpg"}', 'حلق متدلي بلؤلؤة بيضاء أصلية مع خطاف ذهبي. تصميم أنيق يناسب السهرات والمناسبات الخاصة.', 'حلق لؤلؤ متدلي بخطاف ذهبي', 'SL-ER-001', 12, 4.9, 22, false, true, true, '[]'::jsonb, '[]'::jsonb),
('p7', 'أسورة ذهبية منقوشة', 'engraved-gold-bangle', 'accessories', 'bracelets', 195, NULL, '/assets/product-7.jpg', '{"/assets/product-7.jpg"}', 'أسورة ذهبية عريضة بنقوش زهرية دقيقة. تصميم تقليدي بلمسة عصرية. قابلة للفتح من الخلف لسهولة الارتداء.', 'أسورة ذهبية منقوشة بتصميم فريد', 'SL-BR-002', 7, 4.8, 10, false, true, false, '[]'::jsonb, '[]'::jsonb),
('p8', 'محفظة بطاقات وردي بسحاب', 'pink-card-holder-zip', 'bags', 'ladies-bags', 95, 75, '/assets/product-8.jpg', '{"/assets/product-8.jpg"}', 'محفظة صغيرة لحفظ البطاقات باللون الوردي مع سحاب ذهبي. جلد صناعي عالي الجودة. تحتوي على 4 فتحات للبطاقات.', 'محفظة بطاقات وردي بسحاب ذهبي', 'SL-BG-002', 18, 4.4, 6, true, false, false, '[]'::jsonb, '[]'::jsonb),
('p9', 'عقد ذهبي متعدد الطبقات', 'layered-gold-necklace', 'accessories', 'necklaces', 150, NULL, '/assets/insta-1.jpg', '{"/assets/insta-1.jpg"}', 'عقد ذهبي متعدد الطبقات بتصميم عصري. يتكون من 3 سلاسل بأطوال مختلفة مع تعليقات هلال وشمس.', 'عقد ذهبي متعدد الطبقات', 'SL-NK-001', 10, 4.7, 14, true, false, true, '[]'::jsonb, '[]'::jsonb),
('p10', 'طقم ساعة وسوار هدية', 'watch-bracelet-gift-set', 'sets', 'gift-sets', 450, 380, '/assets/category-sets.jpg', '{"/assets/category-sets.jpg"}', 'طقم هدية فاخر يتضمن ساعة روز جولد وسوار ذهبي متدلي. يأتي في صندوق هدايا أنيق مع بطاقة تهنئة.', 'طقم هدية فاخر: ساعة + سوار', 'SL-GS-001', 5, 4.9, 30, false, true, true, '[]'::jsonb, '[]'::jsonb),
('p11', 'ساعة صبايا روز جولد', 'ladies-rose-gold-watch', 'watches', 'ladies-watches', 280, NULL, '/assets/insta-3.jpg', '{"/assets/insta-3.jpg"}', 'ساعة نسائية أنيقة بلون روز جولد بمينا بيج. حزام معدني شبكي. مقاومة للماء حتى 30 متر.', 'ساعة نسائية روز جولد أنيقة', 'SL-WT-002', 9, 4.6, 11, true, false, false, '[]'::jsonb, '[]'::jsonb),
('p12', 'شنطة صغيرة بيج بسلسلة', 'beige-chain-mini-bag', 'bags', 'ladies-bags', 185, NULL, '/assets/insta-4.jpg', '{"/assets/insta-4.jpg"}', 'شنطة صغيرة باللون البيج مع قفل ذهبي وسلسلة كتف. جلد ناعم. مناسبة للسهرات والمناسبات.', 'شنطة صغيرة بيج أنيقة', 'SL-BG-003', 4, 4.8, 16, true, false, false, '[]'::jsonb, '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  price = EXCLUDED.price,
  sale_price = EXCLUDED.sale_price,
  stock = EXCLUDED.stock;

-- الكوبونات الافتراضية
INSERT INTO public.discounts (id, code, type, value, min_order, limit_count, expiry, status, usage) VALUES
(1, 'SARALINE15', 'percent', 15, 100, 100, '2025-07-01', 'active', 45),
(2, 'WELCOME50', 'fixed', 50, 200, 200, '2025-12-31', 'active', 89),
(3, 'FREESHIP', 'shipping', 0, 150, 50, '2025-06-30', 'active', 34),
(4, 'RAMADAN25', 'percent', 25, 300, 120, '2025-04-01', 'expired', 120)
ON CONFLICT (id) DO UPDATE SET
  code = EXCLUDED.code,
  value = EXCLUDED.value;

-- التقييمات الافتراضية
INSERT INTO public.reviews (id, product, product_img, customer, rating, text, date, status) VALUES
(1, 'سوار ذهبي سلسلة دقيق', '/assets/product-1.jpg', 'سارة أحمد', 5, 'منتج رائع وجودة ممتازة! أنصح به بشدة.', '2025-06-01', 'pending'),
(2, 'ساعة روز جولد جلد', '/assets/product-2.jpg', 'نور محمد', 4, 'جميلة جداً لكن الحزام أطول مما توقعت.', '2025-05-28', 'approved'),
(3, 'حلق لؤلؤ بريول ذهبي', '/assets/product-6.jpg', 'ليلا خالد', 5, 'أروع حلق اشتريته في حياتي! أنيقة وراقية.', '2025-05-25', 'pending'),
(4, 'طقم خواتم ذهبية', '/assets/product-4.jpg', 'رنا عبدالله', 3, 'الخواتم حلوة بس الكبير كان واسع شوي.', '2025-05-20', 'rejected')
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text,
  status = EXCLUDED.status;

-- الوسائط الافتراضية
INSERT INTO public.media (id, name, folder, size, url) VALUES
(1, 'hero-main.jpg', 'الرئيسية', '245KB', '/assets/hero-main.jpg'),
(2, 'category-acc.jpg', 'فئات', '189KB', '/assets/category-accessories.jpg'),
(3, 'product-1.jpg', 'منتجات', '156KB', '/assets/product-1.jpg'),
(4, 'product-2.jpg', 'منتجات', '178KB', '/assets/product-2.jpg')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name;
