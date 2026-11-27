import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/BotanicalAccent';

export function CartPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    deliveryCharge,
    finalTotal,
    appliedCoupon,
    updateCartQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#6E6A67]">
        <Link to="/" className="hover:text-[#292725]">Home</Link>
        <span>/</span>
        <span className="font-medium text-[#292725]">Cart</span>
      </nav>

      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725] mb-8">
        Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)}{' '}
        {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? 'Item' : 'Items'})
      </h1>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]/60 py-16 px-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE1D5] text-[#F49A78]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#292725]">Your bag is empty</h2>
          <p className="mt-2 mx-auto max-w-md text-sm text-[#6E6A67]">
            Looks like you haven&apos;t added any pieces to your shopping bag yet.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items + Coupon Box */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] divide-y divide-[#E8E4E0]">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <Link
                      to={`/product/${item.productId}`}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4F3F1] border border-[#E8E4E0]"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        to={`/product/${item.productId}`}
                        className="text-base font-semibold text-[#292725] hover:text-[#EA8762] block truncate"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#6E6A67]">
                        Size: <span className="font-medium text-[#292725]">{item.size}</span> · Colour:{' '}
                        <span className="font-medium text-[#292725]">{item.color.name}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#6E6A67] tabular-nums">
                        Unit Price: {formatINR(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center rounded-lg border border-[#E8E4E0] bg-[#FFFCF9]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-l-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-r-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Line Total & Remove */}
                    <div className="flex items-center gap-4">
                      <div className="text-right tabular-nums">
                        <p className="text-sm font-bold text-[#292725]">
                          {formatINR(item.price * item.quantity)}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-xs text-[#85817E] line-through">
                            {formatINR(item.originalPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-2 text-[#85817E] hover:bg-[#FDF3F1] hover:text-[#B43C2E] transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Apply Coupon Card */}
            <div className="rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]/65 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#F49A78]" />
                  <h2 className="font-sans text-sm font-semibold text-[#292725]">Apply Coupon</h2>
                </div>
                <span className="text-xs text-[#6E6A67]">
                  Try <span className="font-mono font-semibold text-[#292725]">WELCOME10</span> or{' '}
                  <span className="font-mono font-semibold text-[#292725]">VELOURA300</span>
                </span>
              </div>

              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-[#CBE0CF] bg-[#F2F8F3] px-4 py-3 text-sm">
                  <div className="flex items-center gap-2 text-[#2E6F40]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Applied <strong className="font-mono">{appliedCoupon.code}</strong> —{' '}
                      {appliedCoupon.description}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponFeedback(null);
                    }}
                    aria-label="Remove coupon"
                    className="text-xs font-semibold text-[#6E6A67] hover:text-[#292725] flex items-center gap-1"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      if (couponFeedback) setCouponFeedback(null);
                    }}
                    placeholder="Enter coupon code"
                    aria-label="Coupon code"
                    className="flex-1 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-4 py-2.5 text-sm text-[#292725] placeholder:text-[#85817E] focus:border-[#F49A78] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#F49A78] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponFeedback && !couponFeedback.ok && (
                <p className="mt-2 text-xs font-medium text-[#B43C2E]">{couponFeedback.message}</p>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 sticky top-24 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#292725]">Order Summary</h2>

            <div className="space-y-3 text-sm border-b border-[#E8E4E0] pb-4">
              <div className="flex justify-between text-[#5C5855]">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-medium text-[#292725] tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C5855]">
                <span>Discount</span>
                <span className="font-medium text-[#2E6F40] tabular-nums">
                  {discountAmount > 0 ? `-${formatINR(discountAmount)}` : '₹0'}
                </span>
              </div>
              <div className="flex justify-between text-[#5C5855]">
                <span>Delivery</span>
                <span className="font-medium text-[#292725] tabular-nums">
                  {deliveryCharge === 0 ? 'Free' : formatINR(deliveryCharge)}
                </span>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-[#6E6A67]">
                  Add {formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary standard shipping.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-lg font-bold text-[#292725]">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(finalTotal)}</span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F49A78] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/shop"
                className="block w-full rounded-lg border border-[#E8E4E0] py-3 text-center text-sm font-semibold text-[#292725] transition-colors hover:bg-[#F4F3F1]"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
