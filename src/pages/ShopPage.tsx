import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { ProductCard } from '../components/ProductCard';
import { BotanicalCornerLeft, BotanicalCornerRight } from '../components/BotanicalAccent';

const ALL_CATEGORIES = ['All', 'Women', 'Men', 'Accessories', 'Footwear', 'New Arrivals'] as const;
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'One Size', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];
const COLOR_FILTERS = [
  { label: 'Peach', hex: '#F49A78' },
  { label: 'White / Ivory', hex: '#F6F2EA' },
  { label: 'Grey / Slate', hex: '#9E9B97' },
  { label: 'Sand / Beige', hex: '#D8CBB8' },
  { label: 'Charcoal / Indigo', hex: '#2F3640' },
  { label: 'Tan / Espresso', hex: '#8A5A3B' },
];

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

export function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColorGroup, setSelectedColorGroup] = useState<string | null>(null);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState<number>(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Sync URL params when navigating from header/categories
  useEffect(() => {
    const cat = searchParams.get('category') || 'All';
    const q = searchParams.get('search') || '';
    setSelectedCategory(cat);
    setSearchQuery(q);
    setVisibleCount(9);
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(9);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(5000);
    setSelectedSizes([]);
    setSelectedColorGroup(null);
    setInStockOnly(false);
    setSortBy('popular');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory === 'New Arrivals') {
      list = list.filter((p) => p.isNewArrival);
    } else if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (selectedSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    if (selectedColorGroup) {
      const tokens = selectedColorGroup.toLowerCase().split(' / ');
      list = list.filter((p) =>
        p.colors.some((c) => tokens.some((t) => c.name.toLowerCase().includes(t)))
      );
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case 'popular':
      default:
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return list;
  }, [
    products,
    selectedCategory,
    searchQuery,
    maxPrice,
    selectedSizes,
    selectedColorGroup,
    inStockOnly,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const FilterPanel = () => (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#E8E4E0] pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#292725]" />
          <h2 className="font-sans text-sm font-semibold text-[#292725]">Filters</h2>
        </div>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-medium text-[#C9623D] hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6A67] mb-3">
          Category
        </h3>
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? products.length
                : cat === 'New Arrivals'
                  ? products.filter((p) => p.isNewArrival).length
                  : products.filter((p) => p.category === cat).length;

            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                  active
                    ? 'bg-[#FCE1D5]/80 font-semibold text-[#292725]'
                    : 'text-[#5C5855] hover:bg-[#F4F3F1] hover:text-[#292725]'
                }`}
              >
                <span>{cat}</span>
                <span className="text-xs text-[#6E6A67] tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6A67]">
            Price Range
          </h3>
          <span className="text-xs font-semibold text-[#292725] tabular-nums">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={5000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#F49A78] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#6E6A67] tabular-nums">
          <span>₹500</span>
          <span>₹5,000</span>
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6A67] mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_OPTIONS.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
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

      {/* Colour Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6A67] mb-3">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_FILTERS.map((col) => {
            const active = selectedColorGroup === col.label;
            return (
              <button
                key={col.label}
                type="button"
                title={col.label}
                aria-label={`Filter by ${col.label}`}
                onClick={() =>
                  setSelectedColorGroup(active ? null : col.label)
                }
                className={`h-7 w-7 rounded-full border transition-transform ${
                  active
                    ? 'ring-2 ring-[#F49A78] ring-offset-2 scale-110 border-[#292725]'
                    : 'border-[#D4CEC7] hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            );
          })}
        </div>
        {selectedColorGroup && (
          <p className="mt-2 text-xs text-[#6E6A67]">
            Selected: <span className="font-medium text-[#292725]">{selectedColorGroup}</span>
          </p>
        )}
      </div>

      {/* Availability Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6A67] mb-2.5">
          Availability
        </h3>
        <label className="flex items-center gap-2.5 text-sm text-[#292725] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded border-[#D4CEC7] accent-[#F49A78]"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div>
      {/* Shop Header Banner */}
      <section className="relative overflow-hidden border-b border-[#E8E4E0] bg-gradient-to-r from-[#FCE1D5]/65 via-[#FFFCF9] to-[#FCE1D5]/75 py-12 text-center">
        <BotanicalCornerLeft className="hidden sm:block absolute -left-6 -bottom-8 w-44 h-44 opacity-65" />
        <BotanicalCornerRight className="hidden sm:block absolute -right-6 -bottom-8 w-44 h-44 opacity-65" />
        <div className="relative z-10 mx-auto max-w-2xl px-4">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292725]">
            {selectedCategory === 'All' ? 'Shop All' : selectedCategory}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#5C5855]">
            Explore our latest collection of breathable linens, everyday essentials, and timeless accessories.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
              <FilterPanel />
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9">
            {/* Search & Sort Bar */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E4E0] pb-4">
              <div className="flex items-center gap-3 flex-1">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3.5 py-2 text-xs font-semibold text-[#292725] lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                </button>

                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search in catalogue..."
                    aria-label="Search products"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2 pl-9 pr-8 text-sm text-[#292725] placeholder:text-[#85817E] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#85817E] hover:text-[#292725]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="text-sm font-medium text-[#6E6A67] tabular-nums">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
                </span>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort-select" className="text-xs text-[#6E6A67]">
                    Sort by:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-1.5 text-xs font-semibold text-[#292725] focus:border-[#F49A78] focus:outline-none"
                  >
                    <option value="popular">Popular</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Grid or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]/50 py-16 px-6 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                  No matching styles found
                </h2>
                <p className="mt-2 text-sm text-[#6E6A67]">
                  Try adjusting your price range, clearing size selections, or viewing all categories.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-lg bg-[#F49A78] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {visibleProducts.map((product, idx) => (
                    <ProductCard key={product.id} product={product} index={idx} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 6)}
                      className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-8 py-3 text-sm font-semibold text-[#292725] transition-colors hover:bg-[#FCE1D5]"
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#292725]/40"
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#FFFCF9] p-6 shadow-xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F4F3F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterPanel />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-lg bg-[#F49A78] py-2.5 text-sm font-semibold text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
