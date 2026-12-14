"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/gamepad.png",
    discount: 40,
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/images/keyboard.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/images/monitor.png",
    discount: 30,
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: "/images/chair.png",
    discount: 25,
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
  },
];

const pad = (n) => String(n).padStart(2, "0");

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
        <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-[#FAFAFA]">
          -{product.discount}%
        </span>

        <div className="absolute right-3 top-3 flex flex-col gap-2">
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

        <div className="flex h-full w-full items-center justify-center pb-1">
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
      <div className="mt-2 flex gap-3 text-base font-medium leading-6">
        <span className="text-[#DB4444]">${product.price}</span>
        <span className="text-black/50 line-through">${product.oldPrice}</span>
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

export default function Sales() {
  // 3 days, 23 hours, 19 minutes, 56 seconds
  const [secondsLeft, setSecondsLeft] = useState(
    3 * 86400 + 23 * 3600 + 19 * 60 + 56
  );
  const trackRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const time = [
    { label: "Days", value: Math.floor(secondsLeft / 86400) },
    { label: "Hours", value: Math.floor((secondsLeft % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((secondsLeft % 3600) / 60) },
    { label: "Seconds", value: secondsLeft % 60 },
  ];

  const scroll = (dir) =>
    trackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section
      className={`${poppins.className} border-b-black/30 border-b pt-20 pb-[70px] mx-auto w-full max-w-[1170px] bg-white text-black`}
    >
      {/* Label */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <span className="text-base font-semibold leading-5 text-[#DB4444]">
          Today&apos;s
        </span>
      </div>

      {/* Title + countdown + arrows */}
      <div className="mt-5 flex items-end justify-between">
        <div className="flex items-end gap-[87px]">
          <h2
            className={`${inter.className} text-4xl font-semibold leading-[48px] tracking-[0.04em]`}
          >
            Flash Sales
          </h2>

          <div className="flex items-end" aria-label="Time left">
            {time.map((t, i) => (
              <div key={t.label} className="flex items-end">
                <div>
                  <p className="text-xs font-medium leading-[18px]">{t.label}</p>
                  <p
                    className={`${inter.className} text-[32px] font-bold leading-[30px] tracking-[0.04em]`}
                  >
                    {pad(t.value)}
                  </p>
                </div>
                {i < time.length - 1 && (
                  <div className="mx-4 mb-[7px] flex flex-col gap-2" aria-hidden="true">
                    <span className="h-1 w-1 rounded-full bg-[#E07575]" />
                    <span className="h-1 w-1 rounded-full bg-[#E07575]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous"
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
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next"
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
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Products */}
      <div
        ref={trackRef}
        className="mt-10 flex gap-[30px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}