import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { FloatingUI } from './components/FloatingUI';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ForgotPasswordPage, LoginPage, RegisterPage } from './pages/AuthPages';
import { AccountPage } from './pages/AccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AboutPage, CollectionsPage, ContactPage } from './pages/EditorialPages';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Veloura — Discover Your Everyday Style',
  '/shop': 'Shop All — Veloura',
  '/collections': 'Collections — Veloura',
  '/about': 'About Veloura — Style That Feels Like You',
  '/contact': 'Contact Us — Veloura',
  '/wishlist': 'Wishlist — Veloura',
  '/cart': 'Shopping Bag — Veloura',
  '/checkout': 'Checkout — Veloura',
  '/login': 'Sign In — Veloura',
  '/register': 'Create Account — Veloura',
  '/forgot-password': 'Reset Password — Veloura',
  '/account': 'My Account — Veloura',
  '/admin': 'Admin Dashboard — Veloura',
};

function ScrollAndMetaManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = PAGE_TITLES[pathname] || 'Veloura — Discover Your Everyday Style';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <ScrollAndMetaManager />
          <div className="flex min-h-screen flex-col bg-[#FFFCF9] text-[#292725]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
            <SearchModal />
            <FloatingUI />
          </div>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
