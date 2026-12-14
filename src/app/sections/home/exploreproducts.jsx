"use client";

import { useState } from "react";
import { Inter, Poppins } from "next/font/google";
import Button from "@/app/components/common/commonbutton";
import ProductCard from "@/app/components/common/ProductCard";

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

const defaultProducts = [...baseProducts, ...baseProducts].map((p, i) => ({
  ...p,
  id: i + 1,
}));

export function ExploreCard({ product }) {
  return <ProductCard product={product} showOldPrice={false} showDiscount={false} />;
}

function ArrowButton({ direction, onClick, disabled }) {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isLeft ? "Previous" : "Next"}
      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:h-[46px] sm:w-[46px]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 sm:h-6 sm:w-6"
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
    <section className={`${poppins.className} bg-white text-black`}>
      <div className="container pt-14 pb-12 lg:pb-[100px] lg:pt-[70px]">
        {/* Label */}
        <div className="flex items-center gap-4">
          <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <span className="text-sm font-semibold leading-5 text-[#DB4444] sm:text-base">
            {label}
          </span>
        </div>

        {/* Title + arrows */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`${inter.className} text-2xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
          >
            {title}
          </h2>
          <div className="flex items-center gap-2">
            {pages > 1 && (
              <span className="mr-2 text-xs text-black/50 sm:text-sm">
                {page + 1} / {pages}
              </span>
            )}
            <ArrowButton
              direction="left"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            />
            <ArrowButton
              direction="right"
              disabled={page >= pages - 1}
              onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
            />
          </div>
        </div>

        {/* Products grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-[60px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[30px] lg:gap-y-[50px]">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View all */}
        {showViewAll && (
          <div className="mt-10 flex justify-center sm:mt-[60px]">
            <Button href={viewAllHref}>{viewAllText}</Button>
          </div>
        )}
      </div>
    </section>
  );
}
