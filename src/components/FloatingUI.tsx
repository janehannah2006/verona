import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Headphones, HelpCircle, Info, ShoppingBag, X, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';

export function FloatingUI() {
  const {
    cartCount,
    finalTotal,
    setCartDrawerOpen,
    toasts,
    dismissToast,
  } = useStore();
  const [showFloatingBag, setShowFloatingBag] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingBag(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 w-full max-w-xs pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#E8E4E0] bg-[#FFFCF9] p-3.5 shadow-lg"
            >
              {toast.variant === 'success' ? (
                <CheckCircle2 className="h-4 w-4 text-[#2E6F40] shrink-0 mt-0.5" />
              ) : toast.variant === 'error' ? (
                <AlertCircle className="h-4 w-4 text-[#B43C2E] shrink-0 mt-0.5" />
              ) : (
                <Info className="h-4 w-4 text-[#F49A78] shrink-0 mt-0.5" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#292725]">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-[#6E6A67] truncate">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-[#85817E] hover:text-[#292725]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Bottom-Right Actions (Desktop & Compact Mobile) */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
        {/* Floating Cart Indicator when scrolled and bag has items */}
        <AnimatePresence>
          {showFloatingBag && cartCount > 0 && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open floating shopping bag"
              className="hidden sm:flex items-center gap-2.5 rounded-full bg-[#292725] px-4 py-2.5 text-xs font-semibold text-[#FFFCF9] shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
            >
              <ShoppingBag className="h-4 w-4 text-[#F49A78]" />
              <span className="tabular-nums">{cartCount} items · {formatINR(finalTotal)}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating Customer Support Button */}
        <button
          type="button"
          onClick={() => setSupportOpen((v) => !v)}
          aria-label="Customer support and help"
          aria-expanded={supportOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] shadow-md transition-colors hover:bg-[#FCE1D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
        >
          {supportOpen ? <X className="h-5 w-5" /> : <Headphones className="h-5 w-5 text-[#EA8762]" />}
        </button>
      </div>

      {/* Customer Support Popover */}
      <AnimatePresence>
        {supportOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-5 z-40 w-80 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5 shadow-xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#292725]">Veloura Care</h3>
                <p className="text-xs text-[#6E6A67]">Styling, sizing &amp; order support</p>
              </div>
              <HelpCircle className="h-5 w-5 text-[#F49A78]" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl bg-[#F4F3F1] p-3">
                <p className="font-semibold text-[#292725]">Free Shipping &amp; 7-Day Returns</p>
                <p className="mt-0.5 text-[#6E6A67]">
                  Complimentary delivery on orders above ₹1,999. Easy 7-day exchanges &amp; returns.
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F3F1] p-3">
                <p className="font-semibold text-[#292725]">Active Promo Codes</p>
                <p className="mt-0.5 text-[#6E6A67]">
                  Use <span className="font-mono font-semibold text-[#292725]">WELCOME10</span> for 10% OFF or{' '}
                  <span className="font-mono font-semibold text-[#292725]">VELOURA300</span> for ₹300 OFF.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/account?tab=orders"
                onClick={() => setSupportOpen(false)}
                className="rounded-lg border border-[#E8E4E0] px-3 py-2 text-center text-xs font-semibold text-[#292725] hover:bg-[#F4F3F1]"
              >
                Track Order
              </Link>
              <Link
                to="/contact"
                onClick={() => setSupportOpen(false)}
                className="rounded-lg bg-[#F49A78] px-3 py-2 text-center text-xs font-semibold text-white hover:bg-[#EA8762]"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
