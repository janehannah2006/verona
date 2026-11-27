import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/BotanicalAccent';

export function WishlistPage() {
  const { products, wishlist, toggleWishlist, addToCart, setCartDrawerOpen } = useStore();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleMoveToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const size = selectedSizes[productId] || product.sizes[0];
    const color = product.colors[0];
    const added = addToCart(product, size, color, 1);
    if (added) {
      toggleWishlist(productId);
      setCartDrawerOpen(true);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8 border-b border-[#E8E4E0] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
            Your Wishlist
          </h1>
          <p className="mt-1 text-sm text-[#6E6A67]">
            Pieces saved for your everyday wardrobe ({savedProducts.length} items).
          </p>
        </div>
        <Link
          to="/shop"
          className="text-sm font-semibold text-[#C9623D] hover:underline whitespace-nowrap"
        >
          Continue Exploring →
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#E8E4E0] bg-[#F4F3F1]/60 py-16 px-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE1D5] text-[#F49A78]">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#292725]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 mx-auto max-w-md text-sm text-[#6E6A67]">
            Tap the heart icon on any product to save it here for quick access later.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
          >
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => {
            const activeSize = selectedSizes[product.id] || product.sizes[0];
            return (
              <div
                key={product.id}
                className="flex flex-col rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] overflow-hidden"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="relative aspect-[3/4] bg-[#F4F3F1] overflow-hidden"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product.id);
                    }}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFCF9]/90 text-[#6E6A67] border border-[#E8E4E0] hover:text-[#B43C2E]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Link>

                <div className="p-4 flex flex-1 flex-col justify-between space-y-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#6E6A67]">
                      {product.category}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="mt-0.5 block text-sm font-semibold text-[#292725] hover:text-[#EA8762] truncate"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                      <span className="text-sm font-bold text-[#292725]">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-[#85817E] line-through">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    {product.sizes.length > 1 && (
                      <select
                        value={activeSize}
                        onChange={(e) =>
                          setSelectedSizes((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                        aria-label={`Select size for ${product.name}`}
                        className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-2.5 py-1.5 text-xs font-medium text-[#292725]"
                      >
                        {product.sizes.map((s) => (
                          <option key={s} value={s}>
                            Size: {s}
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      type="button"
                      disabled={product.stock === 0}
                      onClick={() => handleMoveToCart(product.id)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F49A78] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA8762] disabled:opacity-50"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{product.stock === 0 ? 'Out of Stock' : 'Move to Cart'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
