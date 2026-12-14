"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { Inter, Poppins } from "next/font/google";
import Button from "@/app/components/common/commonbutton";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const baseProducts = [
  {
    name: "Breed Dry Dog Food",
    image: "/images/dogfood.png",
    price: 100,
    rating: 3,
    reviews: 35,
  },
  {
    name: "CANON EOS DSLR Camera",
    image: "/images/camera.png",
    price: 360,
    rating: 4,
    reviews: 95,
  },
  {
    name: "ASUS FHD Gaming Laptop",
    image: "/images/laptop.png",
    price: 700,
    rating: 5,
    reviews: 325,
  },
  {
    name: "Curology Product Set",
    image: "/images/curology.png",
    price: 500,
    rating: 4,
    reviews: 145,
  },
];

// 8 items (2 rows of 4), same as the design
const defaultProducts = [...baseProducts, ...baseProducts].map((p, i) => ({
  ...p,
  id: i + 1,
}));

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
    <div className="flex gap-[3.5px]" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block h-4 w-4">
            <StarIcon className="absolute inset-0 h-full w-full text-[#BFBFBF]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon className="h-4 w-4 max-w-none text-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function ArrowButton({ direction, onClick }) {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous" : "Next"}
      className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-black hover:text-white"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isLeft ? (
          <>
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </>
        ) : (
          <>
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
          </>
        )}
      </svg>
    </button>
  );
}

/**
 * Single card: { id, name, image, price, rating, reviews }
 */
export function ExploreCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.name);

  return (
    <div className="w-[270px] shrink-0">
      <div className="group relative h-[250px] w-[270px] overflow-hidden rounded bg-[#F5F5F5]">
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
          <button
            type="button"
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
          </button>
        </div>

        <div className="flex h-full w-full items-center justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={190}
            height={180}
            className="h-[180px] w-[190px] object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 h-[41px] w-full translate-y-full bg-black text-base font-medium text-white transition-transform duration-200 group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        {product.name}
      </h3>
      <div className="mt-2 flex items-center gap-3">
        <span className="text-base font-medium leading-6 text-[#DB4444]">
          ${product.price}
        </span>
        <Stars rating={product.rating} />
        <span className="text-sm font-semibold leading-[21px] text-black/50">
          ({product.reviews})
        </span>
      </div>
    </div>
  );
}

/**
 * <ExploreProducts
 *   label="Our Products"
 *   title="Explore Our Products"
 *   products={[...]}
 *   pageSize={8}
 *   viewAllHref="/products"
 * />
 */
export default function ExploreProducts({
  label = "Our Products",
  title = "Explore Our Products",
  products = defaultProducts,
  pageSize = 8,
  showViewAll = true,
  viewAllHref = "/products",
  viewAllText = "View All Products",
}) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(products.length / pageSize));
  const visible = products.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <section
      className={`${poppins.className} mt-[70px] mb-[140px] mx-auto w-full max-w-[1170px] bg-white text-black`}
    >
      {/* Label */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <span className="text-base font-semibold leading-5 text-[#DB4444]">
          {label}
        </span>
      </div>

      {/* Title + arrows */}
      <div className="mt-5 flex items-center justify-between">
        <h2
          className={`${inter.className} text-4xl font-semibold leading-[48px] tracking-[0.04em]`}
        >
          {title}
        </h2>
        <div className="flex gap-2">
          <ArrowButton
            direction="left"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          />
          <ArrowButton
            direction="right"
            onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
          />
        </div>
      </div>

      {/* Products grid */}
      <div className="mt-[60px] grid grid-cols-[repeat(auto-fill,270px)] gap-x-[30px] gap-y-[60px]">
        {visible.map((product) => (
          <ExploreCard key={product.id} product={product} />
        ))}
      </div>

      {/* View all */}
      {showViewAll && (
        <div className="mt-[60px] flex justify-center">
          <Button href={viewAllHref}>{viewAllText}</Button>
        </div>
      )}
    </section>
  );
}