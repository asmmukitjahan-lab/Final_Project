"use client";

import { useEffect, useRef, useState } from "react";
import { Inter, Poppins } from "next/font/google";
import ProductCard from "@/app/components/common/ProductCard";
import Button from "@/app/components/common/commonbutton";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const fallbackProducts = [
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

export default function Sales({ products }) {
  const list = products?.length ? products : fallbackProducts;

  const [secondsLeft, setSecondsLeft] = useState(
    3 * 86400 + 23 * 3600 + 19 * 60 + 56
  );
  const trackRef = useRef(null);

  useEffect(() => {
    const id = setInterval(
      () => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)),
      1000
    );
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
    <section className={`${poppins.className} bg-white text-black`}>
      <div className="container border-b border-black/20 pb-12 pt-4 lg:pb-[70px] lg:pt-10">
        {/* Label */}
        <div className="flex items-center gap-4">
          <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <span className="text-sm font-semibold leading-5 text-[#DB4444] sm:text-base">
            Today&apos;s
          </span>
        </div>

        {/* Title + countdown + arrows */}
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10 lg:gap-[87px]">
            <h2
              className={`${inter.className} text-2xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
            >
              Flash Sales
            </h2>

            <div className="flex items-end" aria-label="Time left">
              {time.map((t, i) => (
                <div key={t.label} className="flex items-end">
                  <div>
                    <p className="text-[11px] font-medium leading-4 sm:text-xs sm:leading-[18px]">
                      {t.label}
                    </p>
                    <p
                      className={`${inter.className} text-2xl font-bold leading-7 tracking-[0.04em] sm:text-[32px] sm:leading-[30px]`}
                    >
                      {pad(t.value)}
                    </p>
                  </div>
                  {i < time.length - 1 && (
                    <div
                      className="mx-2.5 mb-1.5 flex flex-col gap-1.5 sm:mx-4 sm:mb-[7px] sm:gap-2"
                      aria-hidden="true"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#E07575]" />
                      <span className="h-1 w-1 rounded-full bg-[#E07575]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 self-end md:self-auto">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-black hover:text-white sm:h-[46px] sm:w-[46px]"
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
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-black hover:text-white sm:h-[46px] sm:w-[46px]"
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
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Products */}
        <div
          ref={trackRef}
          className="mt-8 flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 sm:gap-[30px]"
        >
          {list.map((product) => (
            <ProductCard key={product.id} product={product} carousel />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:mt-[60px]">
          <Button href="/products">View All Products</Button>
        </div>
      </div>
    </section>
  );
}
