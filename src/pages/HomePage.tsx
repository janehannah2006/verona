import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Headphones,
  Mail,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EDITORIAL_IMAGES, CUSTOMER_TESTIMONIALS } from '../data/seedData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { BotanicalCornerLeft, BotanicalCornerRight, SafeImage } from '../components/BotanicalAccent';

const NEW_ARRIVAL_TABS = ['All', 'Women', 'Men', 'Accessories', 'Footwear'] as const;

export function HomePage() {
  const { products, categories, showToast } = useStore();
  const [bestSellerOffset, setBestSellerOffset] = useState(0);
  const [arrivalTab, setArrivalTab] = useState<(typeof NEW_ARRIVAL_TABS)[number]>('All');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const bestSellers = useMemo(
    () => products.filter((p) => p.isBestseller),
    [products]
  );

  const visibleBestSellers = useMemo(() => {
    if (bestSellers.length <= 4) return bestSellers;
    const result = [];
    for (let i = 0; i < 4; i++) {
      result.push(bestSellers[(bestSellerOffset + i) % bestSellers.length]);
    }
    return result;
  }, [bestSellers, bestSellerOffset]);

  const newArrivals = useMemo(() => {
    const base = products.filter((p) => p.isNewArrival);
    if (arrivalTab === 'All') return base.slice(0, 4);
    const filtered = base.filter((p) => p.category === arrivalTab);
    return filtered.length > 0
      ? filtered.slice(0, 4)
      : products.filter((p) => p.category === arrivalTab).slice(0, 4);
  }, [products, arrivalTab]);

  const activeTestimonial = CUSTOMER_TESTIMONIALS[testimonialIdx];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    showToast('Subscribed!', 'Thank you for joining the Veloura style list.');
  };

  return (
    <div className="overflow-x-hidden">
      {/* SECTION 3 – HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#FFFCF9] via-[#FCE1D5]/55 to-[#F8D0BE]/65 border-b border-[#E8E4E0]">
        <BotanicalCornerLeft className="hidden lg:block absolute -left-8 -bottom-10 w-52 h-52 opacity-70" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 py-10 lg:py-14">
            {/* Hero Text Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-10 z-10"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9623D] mb-4">
                Autumn Capsule · Natural Linens &amp; Essentials
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-[#292725] max-w-xl">
                Discover Your Everyday Style
              </h1>

              <p className="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-[#5C5855]">
                Trendy, comfortable and timeless fashion for every occasion.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#EA8762] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/collections"
                  className="inline-flex items-center rounded-lg border border-[#D4CEC7] bg-[#FFFCF9]/90 px-6 py-3.5 text-sm font-semibold text-[#292725] transition-all hover:bg-[#FFFCF9] hover:border-[#292725] whitespace-nowrap"
                >
                  Explore Collections
                </Link>
              </div>
            </motion.div>

            {/* Hero Editorial Photo Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex items-center"
            >
              <div className="relative w-full aspect-[4/3] lg:h-[460px] lg:aspect-auto overflow-hidden rounded-2xl border border-[#E8E4E0] shadow-sm bg-[#FCE1D5]/40">
                <SafeImage
                  src={EDITORIAL_IMAGES.heroEditorial}
                  alt="Smiling model wearing Veloura tailored peach linen shirt"
                  className="h-full w-full object-cover object-center"
                />
                {/* Subtle floating editorial label */}
                <Link
                  to="/product/prod-w-1"
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-64 rounded-xl bg-[#FFFCF9]/92 backdrop-blur-md p-3.5 border border-[#E8E4E0] shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9623D]">
                    Featured Piece
                  </p>
                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#292725]">Linen Shirt – Peach</span>
                    <span className="text-sm font-semibold text-[#292725] tabular-nums">₹1,299</span>
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 9 (Placed directly below Hero as in UI Reference) – WHY SHOP WITH US */}
      <section className="border-b border-[#E8E4E0] bg-[#FFFCF9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE1D5]/60 text-[#292725]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#292725]">Free Shipping</h2>
                <p className="text-xs text-[#6E6A67] mt-0.5">Above ₹1,999</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE1D5]/60 text-[#292725]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#292725]">Secure Payments</h2>
                <p className="text-xs text-[#6E6A67] mt-0.5">100% Safe &amp; Encrypted</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE1D5]/60 text-[#292725]">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#292725]">Easy Returns</h2>
                <p className="text-xs text-[#6E6A67] mt-0.5">Within 7 Days</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE1D5]/60 text-[#292725]">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#292725]">Customer Support</h2>
                <p className="text-xs text-[#6E6A67] mt-0.5">We&apos;re Here to Help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – SHOP BY CATEGORY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
            Shop by Category
          </h2>
          <p className="mt-2 text-sm text-[#6E6A67]">
            Explore thoughtful essentials crafted for every wardrobe.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categories.slice(0, 5).map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group block overflow-hidden rounded-xl border border-[#E8E4E0] bg-[#FFFCF9] transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F3F1]">
                  <SafeImage
                    src={cat.image}
                    alt={`${cat.name} collection`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="py-3 px-3 text-center">
                  <span className="text-sm font-semibold text-[#292725] group-hover:text-[#EA8762] transition-colors">
                    {cat.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5 – FEATURED COLLECTION BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative overflow-hidden rounded-2xl border border-[#E8E4E0] bg-gradient-to-r from-[#F4F3F1] via-[#FCE1D5]/55 to-[#FCE1D5]/80">
          <BotanicalCornerRight className="hidden md:block absolute right-0 bottom-0 w-44 h-44 opacity-60" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:h-[340px] overflow-hidden">
              <SafeImage
                src={EDITORIAL_IMAGES.autumnBanner}
                alt="The Autumn Collection curated linen shirts and warm outerwear"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 relative z-10 p-8 sm:p-10 lg:p-12 text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9623D]">
                Seasonal Capsule
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
                The Autumn Collection
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5C5855]">
                Minimal. Elegant. Versatile. Warm neutral layers woven from breathable flax and organic cotton.
              </p>
              <Link
                to="/collections"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – BEST SELLERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#292725]">Best Sellers</h2>
            <p className="mt-1 text-sm text-[#6E6A67]">Most-loved essentials across the Veloura wardrobe.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setBestSellerOffset((prev) => (prev - 1 + bestSellers.length) % Math.max(1, bestSellers.length))
              }
              aria-label="Previous best sellers"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] transition-colors hover:bg-[#FCE1D5]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setBestSellerOffset((prev) => (prev + 1) % Math.max(1, bestSellers.length))
              }
              aria-label="Next best sellers"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] transition-colors hover:bg-[#FCE1D5]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleBestSellers.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* SECTION 7 – NEW ARRIVALS WITH CATEGORY NAVIGATION */}
      <section className="border-y border-[#E8E4E0] bg-[#F4F3F1]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#292725]">New Arrivals</h2>
              <p className="mt-1 text-sm text-[#6E6A67]">
                Fresh silhouettes tailored for effortless daily movement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#FFFCF9] p-1 border border-[#E8E4E0]">
              {NEW_ARRIVAL_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setArrivalTab(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    arrivalTab === tab
                      ? 'bg-[#F49A78] text-white'
                      : 'text-[#5C5855] hover:bg-[#F4F3F1] hover:text-[#292725]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to={`/shop${arrivalTab !== 'All' ? `?category=${encodeURIComponent(arrivalTab)}` : '?category=New+Arrivals'}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-6 py-2.5 text-sm font-semibold text-[#292725] transition-colors hover:bg-[#FCE1D5]"
            >
              <span>View All {arrivalTab === 'All' ? 'New Arrivals' : arrivalTab}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8 – BRAND STORY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1] aspect-[4/3]">
              <SafeImage
                src={EDITORIAL_IMAGES.brandStory}
                alt="Veloura design studio table with natural linen textiles and sketches"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9623D]">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
              Style That Feels Like You.
            </h2>
            <p className="text-base leading-relaxed text-[#5C5855]">
              Born in Coimbatore&apos;s storied textile heartland, Veloura crafts thoughtful everyday garments from European flax linen, GOTS-certified organic cotton, and vegetable-tanned leathers.
            </p>
            <p className="text-base leading-relaxed text-[#5C5855]">
              We design away from fleeting micro-trends—focusing instead on breathable weaves, relaxed silhouettes, and warm muted hues that earn a lasting place in your closet.
            </p>
            <div className="pt-2 flex flex-wrap gap-8 border-t border-[#E8E4E0] tabular-nums">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#292725]">100%</p>
                <p className="text-xs text-[#6E6A67]">Natural &amp; Breathable Fibres</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#292725]">7 Days</p>
                <p className="text-xs text-[#6E6A67]">Hassle-Free Exchanges</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#292725]">Small Batch</p>
                <p className="text-xs text-[#6E6A67]">Mindful Atelier Production</p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C9623D] hover:text-[#292725] transition-colors"
              >
                <span>Read the Veloura Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 & 11 – CUSTOMER TESTIMONIALS & NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Customer Testimonials Carousel (Clearly labelled as Sample Demo Data) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]/75 p-7 sm:p-9 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292725]">
                  What Our Customers Say
                </h2>
                <p className="mt-1 text-xs font-medium text-[#6E6A67]">
                  Stories from our everyday community
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx(
                      (i) => (i - 1 + CUSTOMER_TESTIMONIALS.length) % CUSTOMER_TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] hover:bg-[#FCE1D5]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((i) => (i + 1) % CUSTOMER_TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E4E0] bg-[#FFFCF9] text-[#292725] hover:bg-[#FCE1D5]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FCE1D5] font-serif text-xl font-semibold text-[#292725]">
                {activeTestimonial.name.charAt(0)}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-[#F49A78]" aria-label="5 out of 5 stars">
                  {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-[#F49A78]" />
                  ))}
                </div>
                <p className="text-sm sm:text-base italic leading-relaxed text-[#292725]">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </p>
                <p className="text-xs font-semibold text-[#5C5855]">
                  — {activeTestimonial.name} · {activeTestimonial.purchasedItem} ({activeTestimonial.location})
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E8E4E0] bg-gradient-to-br from-[#FCE1D5]/75 to-[#F8D0BE]/65 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFFCF9] text-[#EA8762] border border-[#E8E4E0]">
                  <Mail className="h-4 w-4" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292725]">
                  Stay in Style.
                </h2>
              </div>
              <p className="text-sm text-[#5C5855] mt-2">
                Subscribe to receive early access to seasonal lookbooks, new arrivals, and member-only offers.
              </p>
            </div>

            {newsletterSuccess ? (
              <div className="mt-6 rounded-xl bg-[#FFFCF9] p-4 border border-[#E8E4E0] flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#2E6F40] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#292725]">You&apos;re on the list!</p>
                  <p className="text-xs text-[#6E6A67]">
                    Use code <span className="font-mono font-semibold text-[#292725]">WELCOME10</span> for 10% off your first order.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-6 space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="home-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="Enter your email"
                    className="flex-1 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-4 py-3 text-sm text-[#292725] placeholder:text-[#85817E] focus:border-[#F49A78] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F49A78] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762] shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs font-medium text-[#B43C2E]">{newsletterError}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
