"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  {
    label: "Woman’s Fashion",
    href: "/category/womens-fashion",
    children: [
      { label: "Dresses", href: "/category/womens-fashion/dresses" },
      { label: "Tops & Tees", href: "/category/womens-fashion/tops" },
      { label: "Shoes", href: "/category/womens-fashion/shoes" },
      { label: "Bags", href: "/category/womens-fashion/bags" },
    ],
  },
  {
    label: "Men’s Fashion",
    href: "/category/mens-fashion",
    children: [
      { label: "Shirts", href: "/category/mens-fashion/shirts" },
      { label: "Jackets", href: "/category/mens-fashion/jackets" },
      { label: "Shoes", href: "/category/mens-fashion/shoes" },
      { label: "Watches", href: "/category/mens-fashion/watches" },
    ],
  },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Home & Lifestyle", href: "/category/home-lifestyle" },
  { label: "Medicine", href: "/category/medicine" },
  { label: "Sports & Outdoor", href: "/category/sports-outdoor" },
  { label: "Baby’s & Toys", href: "/category/babys-toys" },
  { label: "Groceries &", href: "/category/groceries" },
  { label: "Health & Beauty", href: "/category/health-beauty" },
];

// Add more objects here to turn the banner into a slider.
// With a single slide the dots are hidden and autoplay is off.
const SLIDES = [
  {
    id: "iphone-14",
    subtitle: "iPhone 14 Series",
    title: "Up to 10% off Voucher",
    cta: "Shop Now",
    href: "/products/iphone-14",
    image: "/iphone.png",
    imageAlt: "iPhone 14 Pro in deep purple",
  },
];

const AUTOPLAY_MS = 5000;

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const ChevronRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 5l7 7-7 7" />
  </svg>
);

const ArrowRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12h18" />
    <path d="M14 5l7 7-7 7" />
  </svg>
);

// const AppleLogo = () => <Image src="/apple.png" alt="logo" />;

const AppleLogo = () => (
  <Image
    src="/apple.png"
    alt="Apple logo"
    width={40}
    height={49}
    className="h-auto w-10"
  />
);

/* ------------------------------------------------------------------ */
/* Sidebar (category menu with flyout sub-menus)                       */
/* ------------------------------------------------------------------ */

function CategorySidebar() {
  const [openIndex, setOpenIndex] = useState(null);
  const asideRef = useRef(null);

  // close on outside click / Escape
  useEffect(() => {
    const onPointerDown = (e) => {
      if (asideRef.current && !asideRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeCategory = openIndex !== null ? CATEGORIES[openIndex] : null;

  return (
    <aside
      ref={asideRef}
      className="relative hidden h-[344px] w-[278px] shrink-0 bg-white lg:block border-r-[#000000]/30 border-r"
      onMouseLeave={() => setOpenIndex(null)}
    >
      <nav aria-label="Categories">
        <ul className="flex w-[217px] flex-col gap-4">
          {CATEGORIES.map((cat, i) => {
            const hasChildren = Boolean(cat.children?.length);

            const rowClass =
              "flex h-6 w-full items-center justify-between text-left text-base leading-6 text-black";

            return (
              <li
                key={cat.label}
                onMouseEnter={() => setOpenIndex(hasChildren ? i : null)}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    className={rowClass}
                    aria-haspopup="true"
                    aria-expanded={openIndex === i}
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span>{cat.label}</span>
                    <ChevronRight />
                  </button>
                ) : (
                  <Link href={cat.href} className={rowClass}>
                    <span>{cat.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* flyout */}
      {activeCategory && (
        <div className="absolute left-[236px] top-0 z-20 w-56 bg-white py-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <ul className="flex flex-col">
            <li>
              <Link
                href={activeCategory.href}
                className="block px-5 py-2 text-base font-medium leading-6 text-black hover:bg-[#F5F5F5]"
                onClick={() => setOpenIndex(null)}
              >
                All {activeCategory.label}
              </Link>
            </li>
            {activeCategory.children.map((child) => (
              <li key={child.label}>
                <Link
                  href={child.href}
                  className="block px-5 py-2 text-base leading-6 text-black hover:bg-[#F5F5F5]"
                  onClick={() => setOpenIndex(null)}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Banner (slider)                                                     */
/* ------------------------------------------------------------------ */

function BannerSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const total = SLIDES.length;

  const goTo = useCallback((i) => setActive((i + total) % total), [total]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Read the browser preference after hydration, then subscribe to changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // autoplay (only when there is more than one slide)
  useEffect(() => {
    if (total < 2 || paused || reduceMotion) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % total),
      AUTOPLAY_MS,
    );
    return () => clearInterval(id);
  }, [total, paused, reduceMotion]);

  const onKeyDown = (e) => {
    if (total < 2) return;
    if (e.key === "ArrowRight") goTo(active + 1);
    if (e.key === "ArrowLeft") goTo(active - 1);
  };

  return (
    <div
      className="relative h-[344px] min-w-0 flex-1 overflow-hidden bg-black"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured offers"
      tabIndex={total > 1 ? 0 : -1}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {/* text block */}
            <div className="absolute left-16 top-[58px] z-10 max-sm:left-6">
              <div className="flex items-center gap-6">
                <AppleLogo />
                <p className="relative top-[3px] text-base leading-6 text-[#FAFAFA]">
                  {slide.subtitle}
                </p>
              </div>

              <h2 className="pt-5 w-[294px] text-[48px] font-semibold leading-[60px] tracking-[0.04em] text-[#FAFAFA] max-sm:w-[220px] max-sm:text-[32px] max-sm:leading-10">
                {slide.title}
              </h2>

              <Link
                href={slide.href}
                className="pt-[22px] inline-flex items-center gap-2 text-base font-medium leading-6 text-[#FAFAFA]"
              >
                <span className="border-b text-4 border-[#FAFAFA] pb-1">
                  {slide.cta}
                </span>
                <ArrowRight />
              </Link>
            </div>

            {/* product image */}
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              width={470}
              height={344}
              priority={i === 0}
              className="pointer-events-none absolute right-0 top-0 h-[344px] w-[470px] max-w-none select-none max-sm:opacity-40"
            />
          </div>
        );
      })}

      {/* pagination dots (hidden when there is only one slide) */}
      {total > 1 && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`h-3 w-3 rounded-full transition-colors ${
                i === active
                  ? "border-2 border-white bg-[#DB4444]"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  return (
    <section>
      <div className="container">
        <div
          className=" pt-10 mb-[165px] mx-auto flex w-full max-w-[1170px] gap-[61px] bg-white"
          aria-label="Hero"
        >
          <CategorySidebar />
          <BannerSlider />
        </div>
      </div>
    </section>
  );
}
