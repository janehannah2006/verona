import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types/store';
import { formatINR } from '../data/seedData';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './BotanicalAccent';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, setCartDrawerOpen } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0];
    const defaultColor = product.colors[0];
    const added = addToCart(product, defaultSize, defaultColor, 1);
    if (added) {
      setCartDrawerOpen(true);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F4F3F1] border border-[#E8E4E0]/70 transition-shadow duration-200 group-hover:shadow-md"
      >
        <SafeImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.name}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Single clean top-left subtle status tag if applicable */}
        {product.stock === 0 ? (
          <span className="absolute top-3 left-3 rounded-md bg-[#292725]/85 px-2.5 py-1 text-[11px] font-medium text-[#FFFCF9]">
            Out of Stock
          </span>
        ) : product.isBestseller ? (
          <span className="absolute top-3 left-3 rounded-md bg-[#FFFCF9]/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#292725] border border-[#E8E4E0]">
            Bestseller
          </span>
        ) : product.isNewArrival ? (
          <span className="absolute top-3 left-3 rounded-md bg-[#FCE1D5]/95 px-2.5 py-1 text-[11px] font-medium text-[#292725]">
            New
          </span>
        ) : null}

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFCF9]/90 backdrop-blur-sm text-[#292725] border border-[#E8E4E0] transition-colors hover:bg-[#FCE1D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? 'fill-[#F49A78] text-[#F49A78]' : 'text-[#292725]'
            }`}
          />
        </button>

        {/* Quick Add Bar */}
        {product.stock > 0 && (
          <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFFCF9]/95 backdrop-blur-sm px-3 py-2.5 text-xs font-semibold text-[#292725] border border-[#E8E4E0] shadow-sm transition-colors hover:bg-[#F49A78] hover:text-white hover:border-[#F49A78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F49A78]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Quick Add</span>
            </button>
          </div>
        )}
      </Link>

      {/* Clean Product Metadata below image */}
      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E6A67]">
            {product.category} · {product.subcategory}
          </span>
          {/* Subtle colour dots */}
          <div className="flex items-center gap-1" aria-label="Available colours">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-2.5 w-2.5 rounded-full border border-[#D4CEC7]"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="text-[15px] font-semibold text-[#292725] transition-colors hover:text-[#EA8762] line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline gap-2 tabular-nums">
          <span className="text-[15px] font-semibold text-[#292725]">
            {formatINR(product.price)}
          </span>
          {discountPct > 0 && (
            <>
              <span className="text-xs text-[#6E6A67] line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-[11px] font-semibold text-[#C9623D]">
                -{discountPct}%
              </span>
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}
