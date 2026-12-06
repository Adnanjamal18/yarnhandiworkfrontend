import React, { useCallback, useEffect, useState } from 'react';
import {
  fetchCurrentAdmin,
  fetchProducts,
  getStoredToken,
  setStoredToken,
} from './api';
import AboutSection from './components/AboutSection';
import AdminLoginModal from './components/AdminLoginModal';
import AdminStudioModal from './components/AdminStudioModal';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import InquiryModal from './components/InquiryModal';
import ProductsSection from './components/ProductsSection';
import type { AdminUser, CrochetProduct } from './types';

function App() {
  const [products, setProducts] = useState<CrochetProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<CrochetProduct | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  const loadProducts = useCallback(async () => {
    try {
      const list = await fetchProducts({
        category: selectedCategory,
        q: searchQuery,
      });
      setProducts(list);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;
    fetchCurrentAdmin()
      .then((user) => setAdmin(user))
      .catch(() => setStoredToken(null));
  }, []);

  const handleSelectProduct = (product: CrochetProduct) => {
    setSelectedProduct(product);
    setIsInquiryOpen(true);
  };

  const handleOpenCustomOrder = () => {
    setSelectedProduct(null);
    setIsInquiryOpen(true);
  };

  const handleLogout = () => {
    setStoredToken(null);
    setAdmin(null);
    setIsStudioOpen(false);
  };

  const featuredProduct = products.find((p) => p.is_featured) || products[0];

  return (
    <div className="app-shell">
      <Header
        admin={admin}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenStudio={() => setIsStudioOpen(true)}
        onLogout={handleLogout}
        onOpenCustomOrder={handleOpenCustomOrder}
      />

      <main>
        <Hero
          featuredProduct={featuredProduct}
          onSelectProduct={handleSelectProduct}
          onOpenCustomOrder={handleOpenCustomOrder}
        />

        <ProductsSection
          products={products}
          loading={loading}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSelectProduct={handleSelectProduct}
        />

        <AboutSection />
      </main>

      <Footer
        onOpenCustomOrder={handleOpenCustomOrder}
        onOpenLogin={() => (admin ? setIsStudioOpen(true) : setIsLoginOpen(true))}
      />

      <InquiryModal
        isOpen={isInquiryOpen}
        product={selectedProduct}
        onClose={() => setIsInquiryOpen(false)}
      />

      <AdminLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={(loggedInAdmin) => {
          setAdmin(loggedInAdmin);
          setIsLoginOpen(false);
          setIsStudioOpen(true);
        }}
      />

      <AdminStudioModal
        isOpen={isStudioOpen && Boolean(admin)}
        products={products}
        onClose={() => setIsStudioOpen(false)}
        onProductsChanged={loadProducts}
      />
    </div>
  );
}

export default App;

