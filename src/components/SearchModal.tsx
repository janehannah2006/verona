import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from './BotanicalAccent';

const QUICK_TERMS = ['Linen Shirt', 'Sneakers', 'Tote', 'Hoodie', 'Watch', 'Trousers'];

export function SearchModal() {
  const { isSearchOpen, setSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#292725]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search Veloura products"
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] shadow-xl"
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-[#E8E4E0] px-4 py-3.5">
              <Search className="h-5 w-5 text-[#85817E] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search linen shirts, sneakers, handbags, watches..."
                className="flex-1 bg-transparent px-3 text-sm sm:text-base text-[#292725] placeholder:text-[#85817E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E6A67] hover:bg-[#F4F3F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6A67] mb-2.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-1.5 text-xs font-medium text-[#292725] transition-colors hover:bg-[#FCE1D5]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6A67]">
                    {query.trim() ? `Matching Styles (${results.length})` : 'Curated Highlights'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9623D] hover:underline"
                  >
                    <span>View all in Shop</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {results.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#6E6A67]">
                    No products matched "{query}". Try searching for "Linen", "Shirt", or "Leather".
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {results.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/product/${prod.id}`);
                        }}
                        className="flex items-center gap-3 rounded-xl border border-[#E8E4E0] bg-[#FFFCF9] p-2.5 text-left transition-colors hover:bg-[#F4F3F1]"
                      >
                        <SafeImage
                          src={prod.image}
                          alt={prod.name}
                          className="h-16 w-14 rounded-lg object-cover object-top shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#292725]">{prod.name}</p>
                          <p className="text-xs text-[#6E6A67]">{prod.category}</p>
                          <p className="mt-1 text-xs font-semibold text-[#292725] tabular-nums">
                            {formatINR(prod.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
