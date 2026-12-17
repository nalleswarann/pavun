import { useState, useEffect } from 'react';
import type { PageId, Product, Order } from './types/ecommerce';
import { PRODUCTS } from './data/products';
import Header from './components/Header';
import MobileDrawer from './components/MobileDrawer';
import HeroBanner from './components/HeroBanner';
import NewArrivalsSection from './components/NewArrivalsSection';
import SareeSplitShowcaseSection from './components/SareeSplitShowcaseSection';
import ShopBySilhouetteSection from './components/ShopBySilhouetteSection';
import SareeCinemaSection from './components/SareeCinemaSection';
import RealBridesSection from './components/RealBridesSection';
import AtelierBookingBanner from './components/AtelierBookingBanner';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import CartDrawer from './components/CartDrawer';
import CustomerCareModal from './components/CustomerCareModal';

// Pages
import CollectionPage from './pages/CollectionPage';
import LookbookPage from './pages/LookbookPage';
import StoresPage from './pages/StoresPage';
import { AboutPage } from './pages/AboutPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import AccountPage from './pages/AccountPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { AuthPage } from './pages/AuthPage';
import { useAuthStore } from './store/useAuthStore';

import ScrollytellingTracker from './components/ScrollytellingTracker';
import useScrollReveal from './hooks/useScrollReveal';
import useSmoothScroll from './hooks/useSmoothScroll';

// Zustand Global State
import { useCartStore } from './store/useCartStore';
import { useWishlistStore } from './store/useWishlistStore';
import { useOrderStore } from './store/useOrderStore';

import './App.css';

export function App() {
  const [activeNav, setActiveNav] = useState<PageId>(() => {
    const rawHash = window.location.hash.replace('#', '') as PageId;
    const rawPath = window.location.pathname.replace('/', '') as PageId;
    const validPages: PageId[] = [
      'home',
      'sarees',
      'banarasi',
      'kanjivaram',
      'tissue',
      'organza',
      'collections',
      'stores',
      'about',
      'product',
      'cart',
      'checkout',
      'order-success',
      'account',
      'admin',
    ];
    if (validPages.includes(rawHash)) return rawHash;
    if (validPages.includes(rawPath)) return rawPath;
    return 'home';
  });

  // Global Store Bindings
  const { items: cartStoreItems, addItem: addToCartStore, removeItem: removeCartStoreItem, updateQuantity: updateCartStoreQty, clearCart: clearCartStore, getItemCount } = useCartStore();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isStandaloneAuth = activeNav === 'login' || activeNav === 'signup' || (activeNav === 'account' && !isAuthenticated);
  const { wishlistIds, toggleWishlist } = useWishlistStore();
  const { currentOrder } = useOrderStore();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(currentOrder);

  // Modals & Drawers state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomerCareOpen, setIsCustomerCareOpen] = useState(false);

  // Sync state with browser URL hash navigation (back/forward & direct links)
  useEffect(() => {
    const onHashChange = () => {
      const rawHash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'sarees',
        'banarasi',
        'kanjivaram',
        'tissue',
        'organza',
        'collections',
        'stores',
        'about',
        'product',
        'cart',
        'checkout',
        'order-success',
        'account',
        'admin',
      ];
      if (rawHash && validPages.includes(rawHash)) {
        setActiveNav(rawHash);
      } else if (!rawHash) {
        setActiveNav('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Activate scroll animations on route navigation & mount
  useScrollReveal(activeNav);

  // Total cart count from Zustand
  const cartCount = getItemCount();

  // Preserves 100% native compositor scrolling
  const isAnyModalOpen = isMobileMenuOpen || isSearchOpen || isCartOpen || isCustomerCareOpen;
  useSmoothScroll({ enabled: false, isModalOpen: isAnyModalOpen });

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeNav]);

  // Cart operations routed to Zustand
  const handleAddToCart = (product: Product, size: string, quantity = 1) => {
    addToCartStore(product, size, quantity);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    const item = cartStoreItems[index];
    if (item) {
      updateCartStoreQty(item.id, newQty);
    }
  };

  const handleRemoveItem = (index: number) => {
    const item = cartStoreItems[index];
    if (item) {
      removeCartStoreItem(item.id);
    }
  };

  // Navigation router
  const handleNavigate = (page: string) => {
    const validPages: PageId[] = [
      'home',
      'sarees',
      'banarasi',
      'kanjivaram',
      'tissue',
      'organza',
      'collections',
      'stores',
      'about',
      'product',
      'cart',
      'checkout',
      'order-success',
      'account',
      'admin',
    ];
    let target = page.replace('#', '') as PageId;
    if (target === ('lehengas' as PageId) || target === ('suits' as PageId)) {
      target = 'sarees';
    }
    if (validPages.includes(target)) {
      setActiveNav(target);
      window.location.hash = target === 'home' ? '' : target;
    } else {
      setActiveNav('home');
      window.location.hash = '';
    }
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (product?: Product | null) => {
    if (product) {
      setSelectedProduct(product);
    }
    setActiveNav('product');
    window.location.hash = 'product';
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderComplete = (order: Order) => {
    setCompletedOrder(order);
    setActiveNav('order-success');
    window.location.hash = 'order-success';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pavun-app-root">
      {/* Luxury Scrollytelling Floating Chapter Rail */}
      {activeNav === 'home' && <ScrollytellingTracker currentPage={activeNav} />}

      {/* Main Fluid Site Container */}
      <div className="pavun-main-wrapper">
        
        {/* Navigation & Header (hidden on Home top, Admin Dashboard & Auth) */}
        {activeNav !== 'home' && activeNav !== 'admin' && !isStandaloneAuth && (
          <Header
            cartCount={cartCount}
            wishlistCount={wishlistIds.length}
            activeNav={activeNav}
            onSelectNav={handleNavigate}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => handleNavigate('account')}
            onOpenAccount={() => handleNavigate('account')}
            onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
          />
        )}

        {/* Dynamic Route Render */}
        <main className="pavun-page-outlet">
          {activeNav === 'home' && (
            <>
              <HeroBanner
                onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
                onExploreCategory={(cat) => handleNavigate(cat)}
              />
              <Header
                cartCount={cartCount}
                wishlistCount={wishlistIds.length}
                activeNav={activeNav}
                forceSolid
                onSelectNav={handleNavigate}
                onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
                onOpenSearch={() => setIsSearchOpen(true)}
                onOpenCart={() => setIsCartOpen(true)}
                onOpenWishlist={() => handleNavigate('account')}
                onOpenAccount={() => handleNavigate('account')}
                onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
              />
              <NewArrivalsSection
                onQuickView={(p) => handleOpenProduct(p)}
                onAddToCart={(p, size) => handleAddToCart(p, size, 1)}
                wishlistIds={wishlistIds}
                onToggleWishlist={toggleWishlist}
                onExploreCategory={(cat) => handleNavigate(cat)}
              />
              <SareeSplitShowcaseSection
                onQuickView={(p) => handleOpenProduct(p)}
              />
              <ShopBySilhouetteSection
                onExploreCategory={(cat) => handleNavigate(cat)}
              />
              <SareeCinemaSection
                onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
                onExploreCollection={() => handleNavigate('sarees')}
              />
              <RealBridesSection
                onQuickView={(p) => handleOpenProduct(p)}
              />
              <AtelierBookingBanner
                onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
              />
            </>
          )}

          {(activeNav === 'sarees' ||
            activeNav === 'banarasi' ||
            activeNav === 'kanjivaram' ||
            activeNav === 'tissue' ||
            activeNav === 'organza') && (
            <CollectionPage
              key={activeNav}
              pageId={activeNav}
              onQuickView={(p) => handleOpenProduct(p)}
              onAddToCart={(p, size) => handleAddToCart(p, size, 1)}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              onNavigateHome={() => handleNavigate('home')}
              onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
            />
          )}

          {activeNav === 'collections' && (
            <LookbookPage
              onQuickView={(p) => handleOpenProduct(p)}
              onNavigateCategory={(cat) => handleNavigate(cat)}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {activeNav === 'product' && (
            <ProductPage
              product={selectedProduct}
              onAddToCart={(p, size, qty) => handleAddToCart(p, size, qty)}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              onNavigateHome={() => handleNavigate('home')}
              onNavigateCategory={(cat) => handleNavigate(cat)}
              onSelectProduct={(p) => handleOpenProduct(p)}
              onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
              onOpenCart={() => setIsCartOpen(true)}
            />
          )}

          {activeNav === 'cart' && (
            <CartPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateCheckout={() => handleNavigate('checkout')}
              onNavigateProduct={(item) => handleOpenProduct(item.product)}
              onExploreProducts={() => handleNavigate('sarees')}
            />
          )}

          {activeNav === 'checkout' && (
            <CheckoutPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateCart={() => handleNavigate('cart')}
              onOrderComplete={handleOrderComplete}
            />
          )}

          {activeNav === 'order-success' && (
            <OrderSuccessPage
              order={completedOrder}
              onNavigateHome={() => handleNavigate('home')}
              onNavigateAccount={() => handleNavigate('account')}
            />
          )}

          {activeNav === 'account' &&
            (isAuthenticated ? (
              <AccountPage
                onNavigateHome={() => handleNavigate('home')}
                onNavigateProduct={(productId) => {
                  const p = PRODUCTS.find((prod) => prod.id === productId);
                  handleOpenProduct(p);
                }}
                onNavigateAdmin={() => handleNavigate('admin')}
              />
            ) : (
              <AuthPage
                initialMode="login"
                onSuccess={() => handleNavigate('account')}
                onNavigateHome={() => handleNavigate('home')}
              />
            ))}

          {(activeNav === 'login' || activeNav === 'signup') && (
            <AuthPage
              initialMode={activeNav}
              onSuccess={() => handleNavigate('account')}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {activeNav === 'admin' && (
            <AdminDashboardPage
              onNavigateHome={() => handleNavigate('home')}
              onNavigateProduct={(productId) => {
                const p = PRODUCTS.find((prod) => prod.id === productId);
                handleOpenProduct(p);
              }}
            />
          )}

          {activeNav === 'stores' && (
            <StoresPage
              onNavigateHome={() => handleNavigate('home')}
              onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
            />
          )}

          {activeNav === 'about' && (
            <AboutPage
              onNavigateCollections={() => handleNavigate('collections')}
              onNavigateStores={() => handleNavigate('stores')}
            />
          )}
        </main>

        {/* Haute Couture Footer */}
        {activeNav !== 'admin' && !isStandaloneAuth && (
          <Footer
            onOpenCustomerCare={() => setIsCustomerCareOpen(true)}
            onNavigatePage={handleNavigate}
          />
        )}
      </div>

      {/* Mobile Drawer (Slide-in Navigation) */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeNav={activeNav}
        onSelectNav={handleNavigate}
        onOpenSearch={() => {
          setIsMobileMenuOpen(false);
          setIsSearchOpen(true);
        }}
        onOpenCustomerCare={() => {
          setIsMobileMenuOpen(false);
          setIsCustomerCareOpen(true);
        }}
      />

      {/* Luxury Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => handleOpenProduct(p)}
        onSelectCategory={(cat) => handleNavigate(cat)}
      />

      {/* Shopping Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartStoreItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={clearCartStore}
        onExploreProducts={() => handleNavigate('sarees')}
        onNavigateCartPage={() => handleNavigate('cart')}
        onNavigateCheckout={() => handleNavigate('checkout')}
      />

      {/* WhatsApp Concierge Customer Care Modal */}
      <CustomerCareModal
        isOpen={isCustomerCareOpen}
        onClose={() => setIsCustomerCareOpen(false)}
      />
    </div>
  );
}

export default App;
