import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const {
    cartCount,
    wishlist,
    user,
    isAnnouncementVisible,
    dismissAnnouncement,
    setCartDrawerOpen,
    setSearchOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* SECTION 1 – ANNOUNCEMENT BAR */}
      <AnimatePresence>
        {isAnnouncementVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden bg-[#FCE1D5] text-[#292725] border-b border-[#E8E4E0]/70"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-center text-xs sm:text-[13px] font-medium relative">
              <p className="pr-7 truncate sm:whitespace-normal">
                Free Shipping on Orders Above ₹1,999 <span className="mx-1.5 text-[#85817E]">|</span>{' '}
                10% OFF Your First Order – Use Code{' '}
                <span className="font-semibold tracking-wide">WELCOME10</span>
              </p>
              <button
                type="button"
                onClick={dismissAnnouncement}
                aria-label="Close announcement bar"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-[#292725]/70 transition-colors hover:bg-[#292725]/10 hover:text-[#292725]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 2 – NAVIGATION */}
      <header
        className={`w-full transition-all duration-200 ${
          scrolled
            ? 'bg-[#FFFCF9]/92 backdrop-blur-md border-b border-[#E8E4E0] shadow-xs'
            : 'bg-[#FFFCF9]/95 border-b border-[#E8E4E0]/60'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#292725] hover:bg-[#F4F3F1] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#292725] whitespace-nowrap shrink-0"
            >
              Veloura
            </Link>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5855]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#292725] ${
                    isActive
                      ? 'text-[#292725] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#F49A78]'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search, Wishlist, Cart & Sign In / Account */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#292725] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#292725] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FCE1D5] px-1 text-[10px] font-bold text-[#292725] tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#292725] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F49A78] px-1 text-[10px] font-bold text-white tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => navigate('/account')}
                className="ml-1 flex items-center gap-2 rounded-lg bg-[#FCE1D5] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#292725] transition-colors hover:bg-[#F49A78] hover:text-white whitespace-nowrap shrink-0"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="ml-1 rounded-lg bg-[#F49A78] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#EA8762] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78] focus-visible:ring-offset-2"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-[#E8E4E0] bg-[#FFFCF9] md:hidden"
            >
              <div className="flex flex-col space-y-1 px-4 py-4">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FCE1D5] text-[#292725] font-semibold'
                          : 'text-[#5C5855] hover:bg-[#F4F3F1] hover:text-[#292725]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-2 border-t border-[#E8E4E0] flex flex-col gap-1">
                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#5C5855] hover:bg-[#F4F3F1]"
                  >
                    Shopping Bag ({cartCount})
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#5C5855] hover:bg-[#F4F3F1]"
                  >
                    Admin Dashboard
                  </Link>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
