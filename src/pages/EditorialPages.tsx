import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/seedData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { BotanicalCornerLeft, BotanicalCornerRight, SafeImage } from '../components/BotanicalAccent';

export function CollectionsPage() {
  const { products } = useStore();
  const autumnProducts = products.filter((p) => p.collection === 'The Autumn Collection').slice(0, 4);
  const essentialsProducts = products.filter((p) => p.collection === 'Everyday Essentials').slice(0, 4);
  const leatherProducts = products.filter((p) => p.collection === 'Minimalist Leather');

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[#E8E4E0] bg-gradient-to-r from-[#FCE1D5]/65 via-[#FFFCF9] to-[#FCE1D5]/70 py-14 text-center">
        <BotanicalCornerLeft className="hidden sm:block absolute -left-6 -bottom-8 w-44 h-44 opacity-60" />
        <BotanicalCornerRight className="hidden sm:block absolute -right-6 -bottom-8 w-44 h-44 opacity-60" />
        <div className="relative z-10 mx-auto max-w-2xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9623D]">
            Curated Lookbooks
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#292725]">
            Seasonal Collections
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5C5855]">
            Cohesive capsules designed around natural fabrics, warm tonal harmony, and effortless layering.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Autumn Capsule */}
        <section>
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#292725]">
                The Autumn Collection
              </h2>
              <p className="mt-1 text-sm text-[#6E6A67]">
                Breathable European flax linens, heavy French terry, and tailored warm-weather trousers.
              </p>
            </div>
            <Link
              to="/shop?category=New+Arrivals"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9623D] hover:underline"
            >
              <span>Shop Full Capsule</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {autumnProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>

        {/* Everyday Essentials */}
        <section className="border-t border-[#E8E4E0] pt-14">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#292725]">
                Everyday Essentials
              </h2>
              <p className="mt-1 text-sm text-[#6E6A67]">
                240 GSM organic cotton tees, crisp Oxford shirts, and court sneakers built for daily rotation.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9623D] hover:underline"
            >
              <span>Explore All Essentials</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {essentialsProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>

        {/* Minimalist Leather & Timepieces */}
        <section className="border-t border-[#E8E4E0] pt-14">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#292725]">
                Minimalist Leather &amp; Timepieces
              </h2>
              <p className="mt-1 text-sm text-[#6E6A67]">
                Vegetable-tanned full-grain handbags, burnished wallets, and sapphire dress watches.
              </p>
            </div>
            <Link
              to="/shop?category=Accessories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9623D] hover:underline"
            >
              <span>View Accessories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leatherProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9623D]">
            About Veloura
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292725]">
            Style That Feels Like You.
          </h1>
          <p className="text-base leading-relaxed text-[#5C5855]">
            Veloura was founded with a simple conviction: everyday clothing should feel breathable on warm mornings, look composed in meetings, and last season after season without chasing noise.
          </p>
          <p className="text-base leading-relaxed text-[#5C5855]">
            Every silhouette is patterned in small batches in Coimbatore using traceable European flax linen, GOTS-certified organic cotton, and vegetable-tanned leathers.
          </p>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#E8E4E0] aspect-[4/3]">
            <SafeImage
              src={EDITORIAL_IMAGES.brandStory}
              alt="Veloura textile atelier"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Policy Sections linked from Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#E8E4E0] pt-12">
        <div id="shipping" className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#292725]">Shipping Policy</h2>
          <p className="text-sm text-[#5C5855] leading-relaxed">
            Orders above ₹1,999 qualify for complimentary Standard Delivery across India (4–6 business days). Express 2-day air delivery is available at ₹199.
          </p>
        </div>
        <div id="returns" className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#292725]">7-Day Easy Returns</h2>
          <p className="text-sm text-[#5C5855] leading-relaxed">
            Unworn items in original packaging with tags intact can be exchanged or returned within 7 days of delivery with doorstep pickup.
          </p>
        </div>
        <div id="privacy" className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#292725]">Privacy Policy</h2>
          <p className="text-sm text-[#5C5855] leading-relaxed">
            Your preferences, bag items, addresses, and order history are stored securely in your browser and are never sold or shared with third parties.
          </p>
        </div>
        <div id="terms" className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#292725]">Terms &amp; Conditions</h2>
          <p className="text-sm text-[#5C5855] leading-relaxed">
            All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Orders qualify for complimentary standard shipping above ₹1,999.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email, and a message (at least 10 characters).');
      return;
    }
    setError('');
    setSent(true);
    showToast('Inquiry received', 'Our Coimbatore studio team will respond shortly.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9623D]">
              Get in Touch
            </span>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-[#292725]">Contact Us</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5855]">
              Have a sizing question, styling inquiry, or order follow-up? Reach our studio directly.
            </p>
          </div>

          <div className="space-y-4 text-sm text-[#292725]">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#F49A78] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Veloura Atelier</p>
                <p className="text-xs text-[#6E6A67]">42 Race Course Road, Coimbatore, Tamil Nadu 641018</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-[#F49A78] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">+91 98765 43210</p>
                <p className="text-xs text-[#6E6A67]">Mon – Sat, 10:00 AM to 6:30 PM IST</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-[#F49A78] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">support@veloura.in</p>
                <p className="text-xs text-[#6E6A67]">Typical reply within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E6F40]" />
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">Message Sent</h2>
              <p className="text-sm text-[#6E6A67]">
                Thank you for writing to Veloura. Our studio team will get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-2 rounded-lg border border-[#E8E4E0] px-5 py-2 text-xs font-semibold text-[#292725]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">Send a Note</h2>
              {error && <p className="text-xs font-medium text-[#B43C2E]">{error}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Meera K"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="meera@example.com"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#292725] mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
