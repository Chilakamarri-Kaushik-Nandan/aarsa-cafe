import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartIcon } from './CartIcon';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#17110E]/92 backdrop-blur-xl border-b border-[#C6A16B]/20 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#17110E]/85 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex flex-col focus-visible:outline-2 focus-visible:outline-[#C6A16B]"
        >
          <span className="font-display text-2xl sm:text-[26px] tracking-[0.28em] text-[#FFFFFF] group-hover:text-[#C6A16B] transition">
            AARSA
          </span>
          <span className="text-[9px] tracking-[0.26em] uppercase text-[#C6A16B]/80 -mt-0.5">
            Specialty Coffee
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-xs uppercase tracking-[0.18em] transition-colors py-1 ${
                  isActive
                    ? 'text-[#C6A16B] font-medium'
                    : 'text-[#E9DCC7]/80 hover:text-[#FFFFFF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C6A16B]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions: Replay 3D, Cart, Auth */}
        <div className="flex items-center gap-3">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay 3D Coffee Intro"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C6A16B]/25 text-[10px] uppercase tracking-[0.16em] text-[#C6A16B] hover:border-[#C6A16B] hover:bg-[#302018]/70 transition cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> 3D Intro
            </button>
          )}

          <CartIcon onClick={openDrawer} />

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#C6A16B]/20">
              <span className="text-xs text-[#E9DCC7]/85 max-w-[120px] truncate">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
                className="p-2 rounded-full text-[#E9DCC7]/70 hover:text-[#FFFFFF] hover:bg-[#302018] transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C6A16B]/40 text-xs uppercase tracking-[0.16em] text-[#E9DCC7] hover:bg-[#C6A16B] hover:text-[#17110E] transition"
            >
              <User className="w-3.5 h-3.5" />
              Sign In
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A16B]/30 bg-[#302018]/60 text-[#E9DCC7] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#17110E]/98 border-b border-[#C6A16B]/20 overflow-hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="px-6 py-6 flex flex-col gap-4"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm uppercase tracking-[0.2em] py-2 border-b border-[#302018] ${
                      isActive ? 'text-[#C6A16B]' : 'text-[#E9DCC7]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                to="/cart"
                className="text-sm uppercase tracking-[0.2em] py-2 border-b border-[#302018] text-[#E9DCC7]"
              >
                Shopping Cart
              </Link>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C6A16B]/40 text-xs uppercase tracking-[0.16em] text-[#E9DCC7]"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out ({user?.name})
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C6A16B] text-[#17110E] text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <User className="w-3.5 h-3.5" /> Sign In
                  </Link>
                )}

                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onReplayIntro();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C6A16B]/35 text-xs uppercase tracking-[0.16em] text-[#C6A16B]"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> 3D Intro
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
