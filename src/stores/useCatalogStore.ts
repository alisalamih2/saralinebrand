import { create } from 'zustand';
import { supabase } from '@/lib/supabaseClient';
import type { Product, Category } from '@/data/products';
import { products as defaultProducts, categories as defaultCategories } from '@/data/products';

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  customer: string;
  phone: string;
  address: string;
  region: string;
  city: string;
  amount: number;
  status: string;
  date: string;
  items: OrderItem[];
}

export interface Discount {
  id: number;
  code: string;
  type: 'percent' | 'fixed' | 'shipping';
  value: number;
  minOrder: number;
  usage: number;
  limit: number;
  expiry: string;
  status: 'active' | 'expired' | 'disabled';
}

export interface Review {
  id: number;
  product: string;
  productImg: string;
  customer: string;
  rating: number;
  text: string;
  date: string;
  status: string;
}

export interface MediaItem {
  id: number;
  name: string;
  folder: string;
  size: string;
  url: string;
}

interface CatalogState {
  products: Product[];
  categories: Category[];
  orders: Order[];
  discounts: Discount[];
  reviews: Review[];
  media: MediaItem[];
  folders: string[];
  loading: boolean;

  fetchCatalog: () => Promise<void>;

  // Products
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, updated: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;

  // Categories
  addCategory: (category: Omit<Category, 'id' | 'productCount'>) => Promise<void>;
  updateCategory: (id: string, updated: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  // Orders
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => Promise<string>;
  updateOrderStatus: (id: string, status: string) => Promise<void>;

  // Discounts
  addDiscount: (discount: Omit<Discount, 'id' | 'usage'>) => Promise<void>;
  deleteDiscount: (id: number) => Promise<void>;

  // Reviews
  addReview: (review: Omit<Review, 'id' | 'status' | 'date'>) => Promise<void>;
  updateReviewStatus: (id: number, status: string) => Promise<void>;

  // Media
  addMediaItem: (item: Omit<MediaItem, 'id'>) => Promise<void>;
  deleteMediaItem: (id: number) => Promise<void>;
  addFolder: (folderName: string) => void;
}

// Helper to convert DB product to TypeScript product
const mapDbProduct = (p: any): Product => ({
  id: p.id,
  name: p.name,
  slug: p.slug,
  category: p.category,
  subcategory: p.subcategory || '',
  price: Number(p.price),
  salePrice: p.sale_price !== null ? Number(p.sale_price) : null,
  image: p.image || '/assets/product-placeholder.jpg',
  images: p.images || [],
  description: p.description || '',
  shortDescription: p.short_description || '',
  sku: p.sku || '',
  stock: Number(p.stock),
  rating: Number(p.rating || 5),
  reviewCount: Number(p.review_count || 0),
  isNew: !!p.is_new,
  isBestSeller: !!p.is_bestseller,
  isFeatured: !!p.is_featured,
  variants: p.variants || [],
  specs: p.specs || [],
});

// Helper to convert DB category to TypeScript category
const mapDbCategory = (c: any): Category => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  image: c.image || '',
  banner: c.banner || '',
  description: c.description || '',
  subcategories: c.subcategories || [],
  productCount: Number(c.product_count || 0),
});

// Helper to convert DB order to TypeScript order
const mapDbOrder = (o: any): Order => ({
  id: o.id,
  customer: o.customer_name || o.customer || '',
  phone: o.phone || '',
  address: o.address || '',
  region: o.region || '',
  city: o.city || '',
  amount: Number(o.amount || 0),
  status: o.status || 'pending',
  date: o.date || (o.created_at ? o.created_at.split('T')[0] : ''),
  items: o.items || [],
});

export const useCatalogStore = create<CatalogState>((set, get) => ({
  products: defaultProducts,
  categories: defaultCategories,
  orders: [],
  discounts: [],
  reviews: [],
  media: [],
  folders: ['كل الوسائط', 'منتجات', 'فئات', 'بانرات', 'شعار', 'مدونة', 'سوشيال'],
  loading: false,

  fetchCatalog: async () => {
    set({ loading: true });
    try {
      // Fetch Categories
      const { data: catData, error: catErr } = await supabase
        .from('categories')
        .select('*')
        .order('id', { ascending: true });

      // Fetch Products
      const { data: prodData, error: prodErr } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: false });

      // Fetch Orders
      const { data: ordData } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      // Fetch Discounts
      const { data: discData } = await supabase
        .from('discounts')
        .select('*')
        .order('id', { ascending: false });

      // Fetch Reviews
      const { data: revData } = await supabase
        .from('reviews')
        .select('*')
        .order('id', { ascending: false });

      // Fetch Media
      const { data: medData } = await supabase
        .from('media')
        .select('*')
        .order('id', { ascending: false });

      const updates: Partial<CatalogState> = {};

      if (catData && !catErr) {
        updates.categories = catData.map(mapDbCategory);
      }
      if (prodData && !prodErr) {
        updates.products = prodData.map(mapDbProduct);
      }
      if (ordData) {
        updates.orders = ordData.map(mapDbOrder);
      }
      if (discData) {
        updates.discounts = discData.map((d: any) => ({
          id: d.id,
          code: d.code,
          type: d.type,
          value: Number(d.value),
          minOrder: Number(d.min_order || 0),
          usage: Number(d.usage || 0),
          limit: Number(d.limit || 0),
          expiry: d.expiry || '',
          status: d.status || 'active',
        }));
      }
      if (revData) {
        updates.reviews = revData.map((r: any) => ({
          id: r.id,
          product: r.product,
          productImg: r.product_img || '',
          customer: r.customer,
          rating: Number(r.rating || 5),
          text: r.text || '',
          date: r.date || '',
          status: r.status || 'pending',
        }));
      }
      if (medData) {
        updates.media = medData;
      }

      set({ ...updates, loading: false });
    } catch (err) {
      console.error('Error fetching catalog from Supabase:', err);
      set({ loading: false });
    }
  },

  addProduct: async (product) => {
    const id = `p-${Date.now()}`;
    const dbProduct = {
      id,
      name: product.name,
      slug: product.slug,
      category: product.category,
      subcategory: product.subcategory,
      price: product.price,
      sale_price: product.salePrice,
      image: product.image,
      images: product.images,
      description: product.description,
      short_description: product.shortDescription,
      sku: product.sku,
      stock: product.stock,
      rating: 5,
      review_count: 0,
      is_new: true,
      is_bestseller: false,
      is_featured: false,
      variants: product.variants || [],
      specs: product.specs || [],
    };

    try {
      const { error } = await supabase.from('products').insert([dbProduct]);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error adding product:', err);
      // Fallback
      const newProduct: Product = {
        ...product,
        id,
        rating: 5,
        reviewCount: 0,
        isNew: true,
        isBestSeller: false,
        isFeatured: false,
      };
      set((state) => ({ products: [newProduct, ...state.products] }));
    }
  },

  updateProduct: async (id, updated) => {
    const dbUpdates: any = {};
    if (updated.name !== undefined) dbUpdates.name = updated.name;
    if (updated.slug !== undefined) dbUpdates.slug = updated.slug;
    if (updated.category !== undefined) dbUpdates.category = updated.category;
    if (updated.subcategory !== undefined) dbUpdates.subcategory = updated.subcategory;
    if (updated.price !== undefined) dbUpdates.price = updated.price;
    if (updated.salePrice !== undefined) dbUpdates.sale_price = updated.salePrice;
    if (updated.image !== undefined) dbUpdates.image = updated.image;
    if (updated.images !== undefined) dbUpdates.images = updated.images;
    if (updated.description !== undefined) dbUpdates.description = updated.description;
    if (updated.shortDescription !== undefined) dbUpdates.short_description = updated.shortDescription;
    if (updated.sku !== undefined) dbUpdates.sku = updated.sku;
    if (updated.stock !== undefined) dbUpdates.stock = updated.stock;
    if (updated.rating !== undefined) dbUpdates.rating = updated.rating;
    if (updated.reviewCount !== undefined) dbUpdates.review_count = updated.reviewCount;
    if (updated.isNew !== undefined) dbUpdates.is_new = updated.isNew;
    if (updated.isBestSeller !== undefined) dbUpdates.is_bestseller = updated.isBestSeller;
    if (updated.isFeatured !== undefined) dbUpdates.is_featured = updated.isFeatured;
    if (updated.variants !== undefined) dbUpdates.variants = updated.variants;
    if (updated.specs !== undefined) dbUpdates.specs = updated.specs;

    try {
      const { error } = await supabase.from('products').update(dbUpdates).eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error updating product:', err);
      // Fallback
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? { ...p, ...updated } : p)),
      }));
    }
  },

  deleteProduct: async (id) => {
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error deleting product:', err);
      // Fallback
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    }
  },

  addCategory: async (category) => {
    const id = `c-${Date.now()}`;
    const dbCategory = {
      id,
      name: category.name,
      slug: category.slug,
      image: category.image,
      banner: category.banner,
      description: category.description,
      subcategories: category.subcategories || [],
      product_count: 0,
    };

    try {
      const { error } = await supabase.from('categories').insert([dbCategory]);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error adding category:', err);
      // Fallback
      const newCategory: Category = {
        ...category,
        id,
        productCount: 0,
      };
      set((state) => ({ categories: [...state.categories, newCategory] }));
    }
  },

  updateCategory: async (id, updated) => {
    const dbUpdates: any = {};
    if (updated.name !== undefined) dbUpdates.name = updated.name;
    if (updated.slug !== undefined) dbUpdates.slug = updated.slug;
    if (updated.image !== undefined) dbUpdates.image = updated.image;
    if (updated.banner !== undefined) dbUpdates.banner = updated.banner;
    if (updated.description !== undefined) dbUpdates.description = updated.description;
    if (updated.subcategories !== undefined) dbUpdates.subcategories = updated.subcategories;
    if (updated.productCount !== undefined) dbUpdates.product_count = updated.productCount;

    try {
      const { error } = await supabase.from('categories').update(dbUpdates).eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error updating category:', err);
      // Fallback
      set((state) => ({
        categories: state.categories.map((c) => (c.id === id ? { ...c, ...updated } : c)),
      }));
    }
  },

  deleteCategory: async (id) => {
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error deleting category:', err);
      // Fallback
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
      }));
    }
  },

  addOrder: async (order) => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const id = `#SL-2025-${randomNum}`;
    const today = new Date().toISOString().split('T')[0];

    const dbOrder = {
      id,
      customer_name: order.customer,
      phone: order.phone,
      address: order.address,
      region: order.region,
      city: order.city,
      amount: order.amount,
      status: 'pending',
      date: today,
      items: order.items,
    };

    try {
      const { error } = await supabase.from('orders').insert([dbOrder]);
      if (error) throw error;
      await get().fetchCatalog();
      return id.replace('#SL-2025-', '');
    } catch (err) {
      console.error('Error adding order:', err);
      // Fallback
      const newOrder: Order = {
        ...order,
        id,
        date: today,
        status: 'pending',
      };
      set((state) => ({ orders: [newOrder, ...state.orders] }));
      return id.replace('#SL-2025-', '');
    }
  },

  updateOrderStatus: async (id, status) => {
    try {
      const { error } = await supabase.from('orders').update({ status }).eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error updating order status:', err);
      // Fallback
      set((state) => ({
        orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      }));
    }
  },

  addDiscount: async (discount) => {
    const id = Date.now();
    const dbDiscount = {
      id,
      code: discount.code,
      type: discount.type,
      value: discount.value,
      min_order: discount.minOrder,
      limit: discount.limit,
      expiry: discount.expiry,
      status: 'active',
      usage: 0,
    };

    try {
      const { error } = await supabase.from('discounts').insert([dbDiscount]);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error adding discount:', err);
      // Fallback
      const newDiscount: Discount = {
        ...discount,
        id,
        usage: 0,
      };
      set((state) => ({ discounts: [newDiscount, ...state.discounts] }));
    }
  },

  deleteDiscount: async (id) => {
    try {
      const { error } = await supabase.from('discounts').delete().eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error deleting discount:', err);
      // Fallback
      set((state) => ({
        discounts: state.discounts.filter((d) => d.id !== id),
      }));
    }
  },

  addReview: async (review) => {
    const id = Date.now();
    const today = new Date().toISOString().split('T')[0];
    const dbReview = {
      id,
      product: review.product,
      product_img: review.productImg,
      customer: review.customer,
      rating: review.rating,
      text: review.text,
      date: today,
      status: 'pending',
    };

    try {
      const { error } = await supabase.from('reviews').insert([dbReview]);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error adding review:', err);
      // Fallback
      const newReview: Review = {
        ...review,
        id,
        status: 'pending',
        date: today,
      };
      set((state) => ({ reviews: [newReview, ...state.reviews] }));
    }
  },

  updateReviewStatus: async (id, status) => {
    try {
      const { error } = await supabase.from('reviews').update({ status }).eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error updating review status:', err);
      // Fallback
      set((state) => ({
        reviews: state.reviews.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
    }
  },

  addMediaItem: async (item) => {
    const id = Date.now();
    const dbMedia = {
      id,
      name: item.name,
      folder: item.folder,
      size: item.size,
      url: item.url,
    };

    try {
      const { error } = await supabase.from('media').insert([dbMedia]);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error adding media item:', err);
      // Fallback
      const newItem: MediaItem = {
        ...item,
        id,
      };
      set((state) => ({ media: [newItem, ...state.media] }));
    }
  },

  deleteMediaItem: async (id) => {
    try {
      const { error } = await supabase.from('media').delete().eq('id', id);
      if (error) throw error;
      await get().fetchCatalog();
    } catch (err) {
      console.error('Error deleting media item:', err);
      // Fallback
      set((state) => ({
        media: state.media.filter((m) => m.id !== id),
      }));
    }
  },

  addFolder: (folderName) => {
    set((state) => {
      if (state.folders.includes(folderName)) return state;
      return { folders: [...state.folders, folderName] };
    });
  },
}));
