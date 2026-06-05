import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCatalogStore } from '@/stores/useCatalogStore';

// Layout components
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import Toast from '@/components/Toast';
import AdminSidebar from '@/pages/admin/AdminSidebar';

// Storefront pages
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import Account from '@/pages/Account';
import Wishlist from '@/pages/Wishlist';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';
import FAQ from '@/pages/FAQ';
import Shipping from '@/pages/Shipping';
import Returns from '@/pages/Returns';
import Privacy from '@/pages/Privacy';

// Admin pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminOrders from '@/pages/admin/AdminOrders';
import AdminProducts from '@/pages/admin/AdminProducts';
import AdminCategories from '@/pages/admin/AdminCategories';
import AdminMedia from '@/pages/admin/AdminMedia';
import AdminReviews from '@/pages/admin/AdminReviews';
import AdminCustomers from '@/pages/admin/AdminCustomers';
import AdminDiscounts from '@/pages/admin/AdminDiscounts';
import AdminTheme from '@/pages/admin/AdminTheme';
import AdminSettings from '@/pages/admin/AdminSettings';

function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <SearchOverlay />
      <Toast />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/collections" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout() {
  const { isAdmin } = useAuthStore();

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen" style={{ background: '#171717' }}>
      <AdminSidebar />
      <div
        className="min-h-screen transition-all duration-300 p-6"
        style={{
          marginRight: 260,
        }}
      >
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/orders" element={<AdminOrders />} />
          <Route path="/products" element={<AdminProducts />} />
          <Route path="/categories" element={<AdminCategories />} />
          <Route path="/media" element={<AdminMedia />} />
          <Route path="/reviews" element={<AdminReviews />} />
          <Route path="/customers" element={<AdminCustomers />} />
          <Route path="/discounts" element={<AdminDiscounts />} />
          <Route path="/theme" element={<AdminTheme />} />
          <Route path="/settings" element={<AdminSettings />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const { initializeAuth, initialized } = useAuthStore();
  const fetchCatalog = useCatalogStore((s) => s.fetchCatalog);

  useEffect(() => {
    initializeAuth();
    fetchCatalog();
  }, [initializeAuth, fetchCatalog]);

  if (!initialized) {
    return (
      <div className="min-h-screen bg-[#171717] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#C6A77B] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const adminPortalEnabled = import.meta.env.VITE_ADMIN_PORTAL_ENABLED === 'true';

  return (
    <Routes>
      <Route path="/*" element={<StorefrontLayout />} />
      {adminPortalEnabled ? (
        <>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminLayout />} />
        </>
      ) : (
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
}

export default App;
