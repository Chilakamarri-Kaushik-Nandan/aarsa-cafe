import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CartFeedbackOverlays } from './components/CartFeedbackOverlays';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorBoundary } from './components/ErrorBoundary';

import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';

const LazyCoffeeIntro = lazy(() =>
  import('./animations/CoffeeIntro').then((mod) => ({
    default: mod.CoffeeIntro,
  }))
);

const INTRO_SEEN_KEY = 'aarsa_intro_seen_session';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const seen = sessionStorage.getItem(INTRO_SEEN_KEY);
      return !seen && window.location.pathname === '/';
    } catch {
      return window.location.pathname === '/';
    }
  });

  const handleFinishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  // Automatically close intro if user navigates directly via browser history
  useEffect(() => {
    if (location.pathname !== '/' && showIntro) {
      setShowIntro(false);
    }
  }, [location.pathname, showIntro]);

  return (
    <div className="min-h-screen flex flex-col bg-[#17110E] text-[#E9DCC7]">
      <ScrollToTop />

      {showIntro && (
        <ErrorBoundary
          fallback={
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#17110E] text-[#E9DCC7] p-6 text-center">
              <h1 className="font-display text-5xl tracking-[0.22em] text-[#FFFFFF]">
                AARSA
              </h1>
              <p className="mt-3 font-editorial italic text-xl text-[#C6A16B]">
                Every Cup Tells a Story.
              </p>
              <button
                type="button"
                onClick={handleFinishIntro}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#C6A16B] text-[#17110E] text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Enter AARSA
              </button>
            </div>
          }
        >
          <Suspense
            fallback={<LoadingScreen message="Loading 3D Coffee Experience..." />}
          >
            <LazyCoffeeIntro onFinish={handleFinishIntro} />
          </Suspense>
        </ErrorBoundary>
      )}

      <Navbar onReplayIntro={handleReplayIntro} />
      <CartDrawer />
      <CartFeedbackOverlays />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<Home onReplayIntro={handleReplayIntro} />}
          />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route
            path="*"
            element={<Home onReplayIntro={handleReplayIntro} />}
          />
        </Routes>
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
