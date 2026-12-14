"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";


const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

/* ---------- fake API helpers (kept here so this file needs no other import) ---------- */

const API = "https://dummyjson.com";

const prettySlug = (slug = "") => slug.replace(/-/g, " ");

// DummyJSON product -> card shape
function toCard(p) {
  const discount = Math.round(p.discountPercentage ?? 0);

  return {
    id: p.id,
    name: p.title,
    image: p.thumbnail,
    price: discount ? Number((p.price * (1 - discount / 100)).toFixed(2)) : p.price,
    oldPrice: discount ? p.price : undefined,
    discount: discount || undefined,
    rating: p.rating ?? 0,
    reviews: p.reviews?.length ?? 0,
  };
}

/* ---------- product card ---------- */

function StarIcon({ className }) {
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

function Stars({ rating }) {
  return (
    <div className="flex gap-[2px]" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block h-[18px] w-[18px]">
            <StarIcon className="absolute inset-0 h-full w-full text-[#BFBFBF]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon className="h-[18px] w-[18px] max-w-none text-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.name);

  return (
    <div className="w-[270px] shrink-0">
      <div className="group relative h-[250px] w-[270px] overflow-hidden rounded bg-[#F5F5F5]">
        {product.discount ? (
          <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-[#FAFAFA]">
            -{product.discount}%
          </span>
        ) : null}

        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label="Add to wishlist"
            aria-pressed={liked}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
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
          <Link
            href={`/product/${product.id}`}
            aria-label="Quick view"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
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
          </Link>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={190}
            height={180}
            className="h-[180px] w-[190px] object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 h-[41px] w-full translate-y-full bg-black text-base font-medium text-white transition-transform duration-200 group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-1 transition-colors hover:text-[#DB4444]"
        >
          {product.name}
        </Link>
      </h3>
      <div className="mt-2 flex gap-3 text-base font-medium leading-6">
        <span className="text-[#DB4444]">${product.price}</span>
        {product.oldPrice ? (
          <span className="text-black/50 line-through">${product.oldPrice}</span>
        ) : null}
      </div>
      <div className="mt-2 flex items-center gap-2.5">
        <Stars rating={product.rating} />
        <span className="text-sm font-semibold leading-[21px] text-black/50">
          ({product.reviews})
        </span>
      </div>
    </div>
  );
}

/* ---------- page section ---------- */

/**
 * <CategoryProducts slug="smartphones" />
 * Loads  https://dummyjson.com/products/category/<slug>  and shows the cards.
 */
export default function CategoryProducts({ slug }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API}/products/category/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProducts((data.products ?? []).map(toCard));
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [slug, reloadKey]);

  const name = prettySlug(slug);

  return (
    <section
      className={`${poppins.className} mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-12 text-black xl:px-0`}
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 text-sm leading-[21px]"
      >
        <Link href="/" className="text-black/50 transition-colors hover:text-black">
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="capitalize text-black">{name}</span>
      </nav>

      <div className="mt-10 flex items-end justify-between">
        <h1
          className={`${inter.className} text-4xl font-semibold capitalize leading-[48px] tracking-[0.04em]`}
        >
          {name}
        </h1>
        {status === "ready" && (
          <p className="text-base leading-6 text-black/50">
            {products.length} products
          </p>
        )}
      </div>

      <div className="mt-[60px]">
        {/* Loading */}
        {status === "loading" && (
          <div className="grid grid-cols-[repeat(auto-fill,270px)] gap-x-[30px] gap-y-[60px]">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="w-[270px]" aria-hidden="true">
                <div className="h-[250px] animate-pulse rounded bg-[#F5F5F5]" />
                <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-[#F5F5F5]" />
                <div className="mt-2 h-6 w-1/3 animate-pulse rounded bg-[#F5F5F5]" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-base leading-6">
              Could not load products. Please check your internet.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("loading");
                setReloadKey((k) => k + 1);
              }}
              className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty */}
        {status === "ready" && products.length === 0 && (
          <p className="py-20 text-center text-base leading-6 text-black/50">
            No products found in this category.
          </p>
        )}

        {/* Products */}
        {status === "ready" && products.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,270px)] justify-center gap-x-[30px] gap-y-[60px] lg:justify-start">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}