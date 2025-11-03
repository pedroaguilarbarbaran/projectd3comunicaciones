import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Toaster } from './components/ui/sonner';


type Page = 'home' | 'products' | 'product' | 'cart' | 'about' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);
  const [productsParams, setProductsParams] = useState<string>('');

  const handleNavigate = (page: string, param?: string) => {
    setCurrentPage(page as Page);
    
    if (page === 'product' && param) {
      setCurrentProductId(param);
    }
    
    if (page === 'products' && param) {
      // Parse category from URL params like "?category=cables"
      const match = param.match(/category=([^&]+)/);
      if (match) {
        setProductsParams(match[1]);
      }
    } else if (page === 'products') {
      setProductsParams('');
    }
    
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} initialCategory={productsParams} />;
      case 'product':
        return currentProductId ? (
          <ProductDetailPage productId={currentProductId} onNavigate={handleNavigate} />
        ) : (
          <ProductsPage onNavigate={handleNavigate} />
        );
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-950">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        <main>{renderPage()}</main>
        <Footer onNavigate={handleNavigate} />
        <Toaster position="top-right" />
      </div>
    </CartProvider>
  );
}
