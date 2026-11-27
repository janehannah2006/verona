import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from './BotanicalAccent';

export function CartDrawer() {
  const {
    cart,
    subtotal,
    discountAmount,
    deliveryCharge,
    finalTotal,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const goTo = (path: string) => {
    setCartDrawerOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-[#292725]/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag"
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFCF9] shadow-2xl border-l border-[#E8E4E0]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E4E0] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#F49A78]" />
                <h2 className="font-serif text-xl font-semibold text-[#292725]">
                  Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close bag drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#6E6A67] transition-colors hover:bg-[#F4F3F1] hover:text-[#292725]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="border-b border-[#E8E4E0] bg-[#FCE1D5]/35 px-6 py-3">
                <p className="text-xs font-medium text-[#292725] mb-1.5">
                  {remainingForFreeShipping === 0
                    ? 'You unlocked Free Standard Shipping!'
                    : `Add ${formatINR(remainingForFreeShipping)} more for Free Standard Shipping`}
                </p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8E4E0]">
                  <div
                    className="h-full rounded-full bg-[#F49A78] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE1D5]/60 text-[#F49A78]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#292725]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6E6A67]">
                    Explore breathable linens, everyday essentials, and handcrafted accessories.
                  </p>
                  <button
                    type="button"
                    onClick={() => goTo('/shop')}
                    className="mt-6 rounded-lg bg-[#F49A78] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
                  >
                    Explore Shop
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E8E4E0]">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={() => setCartDrawerOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F4F3F1] border border-[#E8E4E0]"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-top"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="block truncate text-sm font-semibold text-[#292725] hover:text-[#EA8762]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#6E6A67]">
                              Size: {item.size} · Colour: {item.color.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#85817E] hover:text-[#B43C2E] transition-colors p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-[#E8E4E0] bg-[#FFFCF9]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-l-lg"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-r-lg"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#292725] tabular-nums">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8E4E0] bg-[#F4F3F1]/60 px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6E6A67]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#292725]">{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#2E6F40]">
                      <span>Coupon Discount</span>
                      <span className="tabular-nums font-medium">-{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E6A67]">
                    <span>Delivery</span>
                    <span className="tabular-nums font-medium text-[#292725]">
                      {deliveryCharge === 0 ? 'Free' : formatINR(deliveryCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E8E4E0] pt-2 text-base font-semibold text-[#292725]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(finalTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => goTo('/cart')}
                    className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-4 py-2.5 text-sm font-semibold text-[#292725] transition-colors hover:bg-[#E9E7E5]"
                  >
                    View Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo('/checkout')}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#F49A78] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
