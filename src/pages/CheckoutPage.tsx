import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  MapPin,
  PackageCheck,
  Truck,
  User,
} from 'lucide-react';
import {
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  useStore,
} from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { Order } from '../types/store';
import { BotanicalCornerLeft, BotanicalCornerRight, SafeImage } from '../components/BotanicalAccent';

const STEPS = [
  { id: 1, label: 'Customer', icon: User },
  { id: 2, label: 'Address', icon: MapPin },
  { id: 3, label: 'Shipping', icon: Truck },
  { id: 4, label: 'Payment', icon: CreditCard },
  { id: 5, label: 'Confirmation', icon: PackageCheck },
];

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    appliedCoupon,
    user,
    addresses,
    placeOrder,
    applyCoupon,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [step, setStep] = useState<number>(1);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string>('');

  // Form states
  const [fullName, setFullName] = useState(user?.name || defaultAddr?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || defaultAddr?.phone || '');

  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [stateName, setStateName] = useState(defaultAddr?.state || '');
  const [pinCode, setPinCode] = useState(defaultAddr?.pinCode || '');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('meera@okaxis');
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const shippingCost =
    shippingMethod === 'express'
      ? EXPRESS_SHIPPING_FEE
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
  const orderTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!street.trim() || !city.trim() || !stateName.trim()) {
      setError('Please complete street address, city, and state.');
      return;
    }
    if (!/^\d{6}$/.test(pinCode.trim())) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleStep4Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setError('Please enter a valid UPI ID (e.g., name@okaxis).');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12) {
        setError('Please enter a valid card number.');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim())) {
        setError('Please enter card expiry in MM/YY format.');
        return;
      }
      if (cardCvv.trim().length < 3) {
        setError('Please enter a valid 3-digit CVV.');
        return;
      }
    }
    setError('');
    setStep(5);
  };

  const handlePlaceOrder = () => {
    const order = placeOrder({
      customerName: fullName.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      shippingAddress: {
        street: street.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pinCode: pinCode.trim(),
      },
      shippingMethod,
      paymentMethod,
    });
    setConfirmedOrder(order);
  };

  const cardLast4 = cardNumber.replace(/\D/g, '').slice(-4) || '4242';

  // Confirmed Screen
  if (confirmedOrder) {
    return (
      <div className="relative overflow-hidden py-16 sm:py-24 px-4">
        <BotanicalCornerLeft className="hidden md:block absolute left-0 bottom-0 w-60 h-60 opacity-65" />
        <BotanicalCornerRight className="hidden md:block absolute right-0 bottom-0 w-60 h-60 opacity-65" />

        <div className="relative z-10 mx-auto max-w-xl rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-8 sm:p-12 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F49A78] text-white">
            <Check className="h-8 w-8" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
            Thank You for Your Order!
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#5C5855]">
            Your order <strong className="font-mono text-[#292725]">#{confirmedOrder.id}</strong> has
            been placed successfully. We&apos;ll send an email with the order details and tracking
            information to <strong>{confirmedOrder.customerEmail}</strong>.
          </p>

          <div className="mt-6 rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/70 p-4 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#6E6A67]">Customer</span>
              <span className="font-semibold text-[#292725]">{confirmedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E6A67]">Delivery Address</span>
              <span className="font-semibold text-[#292725]">
                {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.pinCode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E6A67]">Order Total</span>
              <span className="font-bold text-[#292725] tabular-nums">
                {formatINR(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/account?tab=orders"
              className="w-full sm:w-auto rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
            >
              Track Order
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-6 py-3 text-sm font-semibold text-[#292725] transition-colors hover:bg-[#F4F3F1]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#292725]">Your bag is empty</h1>
        <p className="mt-2 text-sm text-[#6E6A67]">
          Add items to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#6E6A67]">
        <Link to="/" className="hover:text-[#292725]">Home</Link>
        <span>/</span>
        <Link to="/cart" className="hover:text-[#292725]">Cart</Link>
        <span>/</span>
        <span className="font-medium text-[#292725]">Checkout</span>
      </nav>

      {/* 5-Step Progress Indicator */}
      <div className="mb-10 overflow-x-auto pb-2">
        <ol className="mx-auto flex max-w-3xl items-center justify-between min-w-[460px]">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const completed = step > s.id;
            const active = step === s.id;
            return (
              <li key={s.id} className="relative flex flex-1 flex-col items-center">
                {idx > 0 && (
                  <div
                    className={`absolute top-4 right-1/2 w-full h-[2px] -z-10 ${
                      step >= s.id ? 'bg-[#F49A78]' : 'bg-[#E8E4E0]'
                    }`}
                  />
                )}
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                    completed
                      ? 'border-[#F49A78] bg-[#F49A78] text-white'
                      : active
                        ? 'border-[#F49A78] bg-[#FCE1D5] text-[#292725]'
                        : 'border-[#E8E4E0] bg-[#FFFCF9] text-[#85817E]'
                  }`}
                >
                  {completed ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <span
                  className={`mt-1.5 text-xs font-medium ${
                    active ? 'text-[#292725] font-semibold' : 'text-[#6E6A67]'
                  }`}
                >
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 sm:p-8">
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-center gap-2 rounded-lg border border-[#E6B8AF] bg-[#FDF3F1] px-4 py-3 text-xs font-medium text-[#B43C2E]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: Customer Information */}
          {step === 1 && (
            <form onSubmit={handleStep1Next} className="space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                Step 1 · Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Meera K"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="meera@example.com"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  <span>Continue to Delivery Address</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Delivery Address */}
          {step === 2 && (
            <form onSubmit={handleStep2Next} className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                  Step 2 · Delivery Details
                </h2>
                {addresses.length > 0 && (
                  <select
                    onChange={(e) => {
                      const picked = addresses.find((a) => a.id === e.target.value);
                      if (picked) {
                        setStreet(picked.street);
                        setCity(picked.city);
                        setStateName(picked.state);
                        setPinCode(picked.pinCode);
                      }
                    }}
                    defaultValue=""
                    className="rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-1.5 text-xs font-medium text-[#292725]"
                  >
                    <option value="" disabled>
                      Fill from saved address...
                    </option>
                    {addresses.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.label} — {a.city}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    Street Address &amp; Landmark *
                  </label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="42 Race Course Road"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Coimbatore"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    State *
                  </label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Tamil Nadu"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">
                    PIN Code (6 digits) *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="641018"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] tabular-nums focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E6A67] hover:text-[#292725]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  <span>Continue to Shipping</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Shipping Method */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                Step 3 · Shipping Method
              </h2>
              <div className="space-y-3">
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors ${
                    shippingMethod === 'standard'
                      ? 'border-[#F49A78] bg-[#FCE1D5]/30'
                      : 'border-[#E8E4E0] hover:bg-[#F4F3F1]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="accent-[#F49A78]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">
                        Standard Delivery (4–6 Business Days)
                      </p>
                      <p className="text-xs text-[#6E6A67]">
                        Complimentary on orders above {formatINR(FREE_SHIPPING_THRESHOLD)}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#292725] tabular-nums">
                    {subtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : formatINR(STANDARD_SHIPPING_FEE)}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors ${
                    shippingMethod === 'express'
                      ? 'border-[#F49A78] bg-[#FCE1D5]/30'
                      : 'border-[#E8E4E0] hover:bg-[#F4F3F1]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="accent-[#F49A78]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">
                        Express Air Courier (1–2 Business Days)
                      </p>
                      <p className="text-xs text-[#6E6A67]">Priority dispatch from Coimbatore</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#292725] tabular-nums">
                    {formatINR(EXPRESS_SHIPPING_FEE)}
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E6A67] hover:text-[#292725]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Payment Selection */}
          {step === 4 && (
            <form onSubmit={handleStep4Next} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                  Step 4 · Payment Method
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6A67]">
                  <Lock className="h-3.5 w-3.5 text-[#F49A78]" />
                  <span>Encrypted Checkout</span>
                </span>
              </div>

              <div className="space-y-3">
                <label
                  className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'upi'
                      ? 'border-[#F49A78] bg-[#FCE1D5]/30'
                      : 'border-[#E8E4E0] hover:bg-[#F4F3F1]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-[#F49A78]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">
                        UPI (GPay, PhonePe, Paytm, BHIM)
                      </p>
                      <p className="text-xs text-[#6E6A67]">Instant confirmation with your UPI ID</p>
                    </div>
                  </div>
                  {paymentMethod === 'upi' && (
                    <div className="mt-3 pl-6">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full max-w-xs rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs text-[#292725]"
                      />
                    </div>
                  )}
                </label>

                <label
                  className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#F49A78] bg-[#FCE1D5]/30'
                      : 'border-[#E8E4E0] hover:bg-[#F4F3F1]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#F49A78]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">
                        Credit / Debit Card
                      </p>
                      <p className="text-xs text-[#6E6A67]">Visa, Mastercard, RuPay</p>
                    </div>
                  </div>
                  {paymentMethod === 'card' && (
                    <div className="mt-3 pl-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-md">
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                        placeholder="4532 8910 2211 4242"
                        className="sm:col-span-3 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs font-mono text-[#292725]"
                      />
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs font-mono text-[#292725]"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="CVV"
                        className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs font-mono text-[#292725]"
                      />
                    </div>
                  )}
                </label>

                <label
                  className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#F49A78] bg-[#FCE1D5]/30'
                      : 'border-[#E8E4E0] hover:bg-[#F4F3F1]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#F49A78]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">Cash on Delivery</p>
                      <p className="text-xs text-[#6E6A67]">
                        Pay {formatINR(orderTotal)} upon doorstep delivery
                      </p>
                    </div>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E6A67] hover:text-[#292725]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  <span>Review Order</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Order Review & Confirmation */}
          {step === 5 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                Step 5 · Review &amp; Place Order
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/60 p-4 space-y-1">
                  <p className="font-semibold text-[#292725] mb-1">Contact &amp; Shipping</p>
                  <p className="text-[#292725] font-medium">{fullName}</p>
                  <p className="text-[#6E6A67]">{email} · {phone}</p>
                  <p className="text-[#6E6A67]">
                    {street}, {city}, {stateName} – {pinCode}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/60 p-4 space-y-1">
                  <p className="font-semibold text-[#292725] mb-1">Delivery &amp; Payment</p>
                  <p className="text-[#292725]">
                    Shipping: {shippingMethod === 'express' ? 'Express Courier (₹199)' : 'Standard Delivery'}
                  </p>
                  <p className="text-[#6E6A67]">
                    Payment:{' '}
                    {paymentMethod === 'upi'
                      ? `UPI (${upiId})`
                      : paymentMethod === 'card'
                        ? `Card ending in •••• ${cardLast4}`
                        : 'Cash on Delivery'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E6A67] hover:text-[#292725]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
                >
                  <Check className="h-4 w-4" />
                  <span>Place Order ({formatINR(orderTotal)})</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 sticky top-24 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-[#292725]">Order Summary</h2>

          <ul className="divide-y divide-[#E8E4E0] max-h-64 overflow-y-auto pr-1">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-3">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-12 rounded-lg object-cover object-top bg-[#F4F3F1] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#292725]">{item.name}</p>
                  <p className="text-[11px] text-[#6E6A67]">
                    {item.size} · {item.color.name} × {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#292725] tabular-nums">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {/* Quick Coupon inside Checkout if not yet applied */}
          {!appliedCoupon && (
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCodeInput}
                  onChange={(e) => setCouponCodeInput(e.target.value)}
                  placeholder="Promo code (e.g. WELCOME10)"
                  className="flex-1 rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-xs text-[#292725]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = applyCoupon(couponCodeInput);
                    setCouponMsg(res.message);
                  }}
                  className="rounded-lg bg-[#292725] px-3 py-2 text-xs font-semibold text-white hover:bg-[#3D3A37]"
                >
                  Apply
                </button>
              </div>
              {couponMsg && <p className="text-[11px] text-[#6E6A67]">{couponMsg}</p>}
            </div>
          )}

          <div className="space-y-2 border-t border-[#E8E4E0] pt-4 text-sm">
            <div className="flex justify-between text-[#5C5855]">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium text-[#292725]">{formatINR(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#2E6F40]">
                <span>Discount ({appliedCoupon?.code})</span>
                <span className="tabular-nums font-medium">-{formatINR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5C5855]">
              <span>Shipping</span>
              <span className="tabular-nums font-medium text-[#292725]">
                {shippingCost === 0 ? 'Free' : formatINR(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E8E4E0] pt-2.5 text-base font-bold text-[#292725]">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(orderTotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
