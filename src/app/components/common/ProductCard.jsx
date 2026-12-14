"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { useToast } from "@/app/components/common/toastcontext";

export function StarIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.27l-6.18 3.24L7 13.63l-5-4.87 6.91-1L12 1.5z" />
    </svg>
  );
}

export function Stars({ rating = 0, size = 18 }) {
  return (
    <div className="flex gap-[2px]" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span
            key={i}
            className="relative inline-block"
            style={{ width: size, height: size }}
          >
            <StarIcon className="absolute inset-0 h-full w-full text-[#BFBFBF]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon
                className="max-w-none text-[#FFAD33]"
                style={{ width: size, height: size }}
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!product) return null;
  const liked = isInWishlist(product.name);
  const productHref = `/product/${product.productId ?? product.id}`;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-6 text-black shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-black transition-colors hover:bg-[#DB4444] hover:text-white"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-center">
          <div className="relative flex h-60 items-center justify-center rounded bg-[#F5F5F5] p-4 sm:h-72">
            {product.discount ? (
              <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-2.5 py-1 text-xs font-medium text-white">
                -{product.discount}%
              </span>
            ) : null}
            <Image
              src={product.image}
              alt={product.name}
              width={220}
              height={220}
              className="h-full max-h-56 w-auto object-contain"
            />
          </div>

          <div className="flex flex-col">
            {product.category && (
              <span className="text-xs font-medium uppercase tracking-wider text-black/50">
                {String(product.category).replace(/-/g, " ")}
              </span>
            )}
            <h3 className="mt-1 text-xl font-semibold leading-7 text-black">
              {product.name}
            </h3>

            <div className="mt-2 flex items-center gap-2">
              <Stars rating={product.rating ?? 4.5} size={16} />
              <span className="text-xs text-black/50">
                ({product.reviews ?? 0} reviews)
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#DB4444]">
                ${product.price}
              </span>
              {product.oldPrice ? (
                <span className="text-base text-black/40 line-through">
                  ${product.oldPrice}
                </span>
              ) : null}
            </div>

            <p className="mt-3 line-clamp-4 text-sm leading-6 text-black/70">
              {product.description ||
                "Quality product available with fast delivery and 30-day easy returns."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex h-10 items-center rounded border border-black/30">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 text-lg hover:bg-[#F5F5F5]"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 text-lg hover:bg-[#F5F5F5]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, qty);
                  showToast(`Added ${product.name} to cart`);
                  onClose();
                }}
                className="flex-1 rounded bg-[#DB4444] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#E07575]"
              >
                Add To Cart
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product);
                  showToast(
                    liked
                      ? `Removed ${product.name} from wishlist`
                      : `Added ${product.name} to wishlist`,
                    "info"
                  );
                }}
                aria-label="Toggle wishlist"
                className={`flex h-10 w-10 items-center justify-center rounded border border-black/30 ${
                  liked ? "text-[#DB4444]" : "text-black"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill={liked ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            <Link
              href={productHref}
              onClick={onClose}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-black underline underline-offset-4 hover:text-[#DB4444]"
            >
              View full product details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Shared responsive ProductCard used across Home, Shop, Category, Wishlist, Related.
 */
export default function ProductCard({
  product,
  carousel = false,
  showOldPrice = true,
  showDiscount = true,
}) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [quickOpen, setQuickOpen] = useState(false);

  const liked = isInWishlist(product.name);
  const productHref = `/product/${product.productId ?? product.id}`;

  const handleAdd = () => {
    addToCart(product);
    showToast(`Added "${product.name}" to cart`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    showToast(
      liked
        ? `Removed "${product.name}" from wishlist`
        : `Saved "${product.name}" to wishlist`,
      "info"
    );
  };

  return (
    <>
      <div className={carousel ? "w-[230px] shrink-0 sm:w-[270px]" : "w-full"}>
        <div className="group relative h-[220px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[250px]">
          {showDiscount && product.discount ? (
            <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-2.5 py-1 text-xs leading-[18px] text-[#FAFAFA]">
              -{product.discount}%
            </span>
          ) : product.isNew ? (
            <span className="absolute left-3 top-3 z-10 rounded bg-[#00FF66] px-2.5 py-1 text-xs font-medium leading-[18px] text-black">
              NEW
            </span>
          ) : null}

          <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleWishlist}
              aria-label="Add to wishlist"
              aria-pressed={liked}
              className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-xs transition hover:text-[#DB4444]"
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 ${liked ? "text-[#DB4444]" : ""}`}
                fill={liked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setQuickOpen(true)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-xs transition hover:text-[#DB4444]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>

          <Link
            href={productHref}
            className="flex h-full w-full items-center justify-center p-4 pb-10 lg:pb-4"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={190}
              height={180}
              className="h-[150px] w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-[180px]"
            />
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            className="absolute bottom-0 left-0 h-[40px] w-full cursor-pointer bg-black text-sm font-medium text-white transition-transform duration-200 lg:translate-y-full lg:text-base lg:group-hover:translate-y-0 lg:focus-visible:translate-y-0"
          >
            Add To Cart
          </button>
        </div>

        <h3 className="mt-3 text-base font-medium leading-6 text-black sm:mt-4">
          <Link
            href={productHref}
            className="line-clamp-1 transition-colors hover:text-[#DB4444]"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center gap-3 text-base font-medium leading-6 sm:mt-2">
          <span className="text-[#DB4444]">${product.price}</span>
          {showOldPrice && product.oldPrice ? (
            <span className="text-black/50 line-through">
              ${product.oldPrice}
            </span>
          ) : null}
        </div>
        <div className="mt-1.5 flex items-center gap-2.5 sm:mt-2">
          <Stars rating={product.rating ?? 0} />
          <span className="text-sm font-semibold leading-[21px] text-black/50">
            ({product.reviews ?? 0})
          </span>
        </div>
      </div>

      {quickOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickOpen(false)}
        />
      )}
    </>
  );
}
