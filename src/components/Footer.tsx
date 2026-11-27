import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to Veloura', 'Welcome notes and seasonal drops will arrive in your inbox.');
  };

  return (
    <footer className="border-t border-[#E8E4E0] bg-[#FFFCF9] text-[#292725]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-serif text-3xl font-semibold tracking-tight text-[#292725]">
              Veloura
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#6E6A67]">
              Discover stylish, breathable, and comfortable fashion thoughtfully curated for your everyday life.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Social Profile', 'Follow @veloura.atelier on Instagram', 'info');
                }}
                aria-label="Veloura Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E4E0] text-[#292725] transition-colors hover:bg-[#FCE1D5] hover:border-[#F49A78]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Social Profile', 'Follow @veloura_style on X', 'info');
                }}
                aria-label="Veloura X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E4E0] text-[#292725] transition-colors hover:bg-[#FCE1D5] hover:border-[#F49A78]"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Email Veloura"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E4E0] text-[#292725] transition-colors hover:bg-[#FCE1D5] hover:border-[#F49A78]"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#292725]">Shop</h3>
            <ul className="space-y-2.5 text-sm text-[#6E6A67]">
              <li>
                <Link to="/shop?category=Women" className="hover:text-[#292725] transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Men" className="hover:text-[#292725] transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Accessories" className="hover:text-[#292725] transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Footwear" className="hover:text-[#292725] transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=New+Arrivals" className="hover:text-[#292725] transition-colors">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#292725]">Support</h3>
            <ul className="space-y-2.5 text-sm text-[#6E6A67]">
              <li>
                <Link to="/contact" className="hover:text-[#292725] transition-colors">
                  Contact &amp; FAQs
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-[#292725] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/about#returns" className="hover:text-[#292725] transition-colors">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link to="/about#shipping" className="hover:text-[#292725] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#EA8762] font-medium transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#292725]">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#6E6A67]">
              <li>
                <Link to="/about" className="hover:text-[#292725] transition-colors">
                  About Veloura
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#292725] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/about#privacy" className="hover:text-[#292725] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/about#terms" className="hover:text-[#292725] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Mini Newsletter */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#292725]">Contact</h3>
            <ul className="space-y-2.5 text-xs text-[#6E6A67]">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#F49A78] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#F49A78] shrink-0" />
                <span>support@veloura.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#F49A78] shrink-0 mt-0.5" />
                <span>Coimbatore, Tamil Nadu</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="pt-2">
              <label htmlFor="footer-newsletter" className="block text-xs font-medium text-[#292725] mb-1.5">
                Style Updates
              </label>
              {subscribed ? (
                <div className="flex items-center gap-1.5 text-xs text-[#2E6F40] font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Subscribed!</span>
                </div>
              ) : (
                <div className="flex">
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full min-w-0 rounded-l-lg border border-[#E8E4E0] bg-[#F4F3F1] px-2.5 py-2 text-xs text-[#292725] placeholder:text-[#85817E] focus:border-[#F49A78] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex items-center justify-center rounded-r-lg bg-[#F49A78] px-2.5 text-white hover:bg-[#EA8762] transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {error && <p className="mt-1 text-[11px] text-[#B43C2E]">{error}</p>}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E8E4E0] pt-6 text-xs text-[#6E6A67]">
          <p>© {new Date().getFullYear()} Veloura. All rights reserved.</p>
          <p>Coimbatore, Tamil Nadu · Handcrafted Everyday Apparel</p>
        </div>
      </div>
    </footer>
  );
}
