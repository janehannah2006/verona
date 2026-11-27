import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { ProductColor } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/BotanicalAccent';

const GALLERY_ANGLES = [
  { label: 'Front Studio', transformClass: 'scale-100 object-top' },
  { label: 'Editorial Crop', transformClass: 'scale-[1.12] object-center' },
  { label: 'Fabric Texture', transformClass: 'scale-[1.24] object-top' },
  { label: 'Silhouette Detail', transformClass: 'scale-[1.08] object-bottom' },
];

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist, setCartDrawerOpen } = useStore();

  const product = useMemo(
    () => products.find((p) => p.id === id || p.slug === id),
    [products, id]
  );

  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectionError, setSelectionError] = useState<string>('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Reset local selection when product ID changes
  useEffect(() => {
    setActiveAngleIdx(0);
    setSelectedColor(null);
    setSelectedSize(null);
    setQuantity(1);
    setSelectionError('');
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#292725]">Product not found</h1>
        <p className="mt-2 text-sm text-[#6E6A67]">
          This item may have been removed from the catalogue.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const validateAndExecute = (mode: 'cart' | 'buy') => {
    if (!selectedColor && !selectedSize) {
      setSelectionError('Please choose both a colour and a size before continuing.');
      return;
    }
    if (!selectedColor) {
      setSelectionError('Please select a colour option.');
      return;
    }
    if (!selectedSize) {
      setSelectionError('Please select a size before adding to bag.');
      return;
    }

    setSelectionError('');
    const ok = addToCart(product, selectedSize, selectedColor, quantity);
    if (!ok) return;

    if (mode === 'buy') {
      navigate('/checkout');
    } else {
      setCartDrawerOpen(true);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6E6A67]">
        <Link to="/" className="hover:text-[#292725]">Home</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#292725]">
          {product.category}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#292725] truncate">{product.name}</span>
      </nav>

      {/* Main 2-Column Contiguous Purchase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-24">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
            {GALLERY_ANGLES.map((angle, idx) => (
              <button
                key={angle.label}
                type="button"
                onClick={() => setActiveAngleIdx(idx)}
                aria-label={`View ${angle.label}`}
                className={`relative h-20 w-16 sm:h-24 sm:w-20 shrink-0 overflow-hidden rounded-xl border transition-all bg-[#F4F3F1] ${
                  activeAngleIdx === idx
                    ? 'border-[#F49A78] ring-2 ring-[#F49A78]/35'
                    : 'border-[#E8E4E0] opacity-75 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={product.image}
                  alt={`${product.name} — ${angle.label}`}
                  className={`h-full w-full object-cover ${angle.transformClass}`}
                />
              </button>
            ))}
          </div>

          {/* Primary Photo Frame */}
          <div className="relative flex-1 aspect-[3/4] overflow-hidden rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]">
            <motion.div
              key={activeAngleIdx}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full"
            >
              <SafeImage
                src={product.image}
                alt={product.name}
                className={`h-full w-full object-cover transition-transform duration-500 ${GALLERY_ANGLES[activeAngleIdx].transformClass}`}
              />
            </motion.div>

            {product.isBestseller && (
              <span className="absolute top-4 right-4 rounded-md bg-[#F49A78] px-3 py-1 text-xs font-semibold text-white">
                Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9623D]">
              {product.collection || product.category} · {product.subcategory}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
              <div className="flex items-center gap-0.5 text-[#F49A78]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#F49A78]" />
                ))}
              </div>
              <span className="font-semibold text-[#292725] tabular-nums">{product.rating}</span>
              <span className="text-[#6E6A67] tabular-nums">
                ({product.reviewCount} Reviews)
              </span>
            </div>

            {/* Pricing */}
            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-bold text-[#292725]">{formatINR(product.price)}</span>
              {discountPct > 0 && (
                <>
                  <span className="text-base text-[#85817E] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-sm font-semibold text-[#C9623D]">
                    ({discountPct}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#6E6A67]">
              Inclusive of all taxes · {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#5C5855]">{product.description}</p>

          {/* Colour Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#292725]">
                Colour:{' '}
                <span className="font-normal text-[#6E6A67]">
                  {selectedColor ? selectedColor.name : 'Select a colour'}
                </span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((col) => {
                const isSelected = selectedColor?.name === col.name;
                return (
                  <button
                    key={col.name}
                    type="button"
                    onClick={() => {
                      setSelectedColor(col);
                      setSelectionError('');
                    }}
                    aria-label={`Select colour ${col.name}`}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-transform ${
                      isSelected
                        ? 'ring-2 ring-[#F49A78] ring-offset-2 border-[#292725] scale-105'
                        : 'border-[#D4CEC7] hover:scale-105'
                    }`}
                    style={{ backgroundColor: col.hex }}
                  >
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[#292725] drop-shadow-xs" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#292725]">
                Size:{' '}
                <span className="font-normal text-[#6E6A67]">
                  {selectedSize || 'Select a size'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#C9623D] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSelectionError('');
                    }}
                    className={`min-w-[48px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#F49A78] bg-[#F49A78] text-white'
                        : 'border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] hover:bg-[#F4F3F1]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inline Validation Error when size/colour missing */}
          {selectionError && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-[#E6B8AF] bg-[#FDF3F1] px-3.5 py-2.5 text-xs font-medium text-[#B43C2E]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{selectionError}</span>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-[#292725]">Quantity</span>
            <div className="inline-flex items-center rounded-lg border border-[#E8E4E0] bg-[#FFFCF9]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-l-lg"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center text-[#292725] hover:bg-[#F4F3F1] rounded-r-lg"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-1">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={product.stock === 0}
                onClick={() => validateAndExecute('cart')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex h-12 w-12 items-center justify-center rounded-lg border transition-colors ${
                  wishlisted
                    ? 'border-[#F49A78] bg-[#FCE1D5]/60 text-[#F49A78]'
                    : 'border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] hover:bg-[#F4F3F1]'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-[#F49A78]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => validateAndExecute('buy')}
              className="w-full rounded-lg border border-[#292725] bg-[#FFFCF9] px-6 py-3 text-sm font-semibold text-[#292725] transition-colors hover:bg-[#292725] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
          </div>

          {/* Service Commitments */}
          <div className="grid grid-cols-3 gap-3 border-t border-b border-[#E8E4E0] py-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="h-4 w-4 text-[#292725]" />
              <span className="text-xs font-semibold text-[#292725]">Easy Returns</span>
              <span className="text-[11px] text-[#6E6A67]">Within 7 Days</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-[#292725]" />
              <span className="text-xs font-semibold text-[#292725]">Secure Payment</span>
              <span className="text-[11px] text-[#6E6A67]">UPI, Cards &amp; COD</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-4 w-4 text-[#292725]" />
              <span className="text-xs font-semibold text-[#292725]">Free Shipping</span>
              <span className="text-[11px] text-[#6E6A67]">Above ₹1,999</span>
            </div>
          </div>

          {/* Product Specifications & Policies */}
          <div className="space-y-4">
            <div>
              <h2 className="font-sans text-sm font-semibold text-[#292725] mb-2.5">
                Product Specifications
              </h2>
              <dl className="divide-y divide-[#E8E4E0] rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/50 px-4">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5 text-xs">
                    <dt className="font-medium text-[#6E6A67]">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#292725]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-[#E8E4E0] bg-[#FFFCF9] p-4 space-y-2 text-xs text-[#6E6A67]">
              <p>
                <strong className="text-[#292725]">Shipping Info:</strong> Dispatched within 24–48 business hours. Complimentary standard shipping on orders above ₹1,999.
              </p>
              <p>
                <strong className="text-[#292725]">Return Policy:</strong> Unworn items with original tags may be returned or exchanged within 7 days of delivery.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 border-t border-[#E8E4E0] pt-12">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292725] mb-7">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 bg-[#292725]/40 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#292725]">Veloura Size Guide</h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F4F3F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[#6E6A67] mb-4">
              Measurements in inches. Tailored with a relaxed, breathable ease for everyday comfort.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E4E0] text-[#6E6A67]">
                    <th className="py-2 pr-4 font-semibold">Size</th>
                    <th className="py-2 pr-4 font-semibold">Chest (in)</th>
                    <th className="py-2 pr-4 font-semibold">Waist (in)</th>
                    <th className="py-2 font-semibold">Length (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4E0] text-[#292725]">
                  <tr><td className="py-2 pr-4 font-semibold">XS</td><td className="py-2 pr-4">34–35</td><td className="py-2 pr-4">27–28</td><td className="py-2">26.0</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">S</td><td className="py-2 pr-4">36–37</td><td className="py-2 pr-4">29–30</td><td className="py-2">27.0</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">M</td><td className="py-2 pr-4">38–39</td><td className="py-2 pr-4">31–32</td><td className="py-2">28.0</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">L</td><td className="py-2 pr-4">40–42</td><td className="py-2 pr-4">33–35</td><td className="py-2">29.0</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">XL</td><td className="py-2 pr-4">43–45</td><td className="py-2 pr-4">36–38</td><td className="py-2">30.0</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
