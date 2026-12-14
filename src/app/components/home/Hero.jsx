"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    label: "Woman’s Fashion",
    href: "/category/womens-fashion",
    children: [
      { label: "Dresses", href: "/category/womens-dresses" },
      { label: "Tops & Tees", href: "/category/tops" },
      { label: "Shoes", href: "/category/womens-shoes" },
      { label: "Bags", href: "/category/womens-bags" },
    ],
  },
  {
    label: "Men’s Fashion",
    href: "/category/mens-fashion",
    children: [
      { label: "Shirts", href: "/category/mens-shirts" },
      { label: "Shoes", href: "/category/mens-shoes" },
      { label: "Watches", href: "/category/mens-watches" },
    ],
  },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Home & Lifestyle", href: "/category/home-lifestyle" },
  { label: "Medicine", href: "/category/medicine" },
  { label: "Sports & Outdoor", href: "/category/sports-outdoor" },
  { label: "Baby’s & Toys", href: "/category/babys-toys" },
  { label: "Groceries & Pets", href: "/category/groceries" },
  { label: "Health & Beauty", href: "/category/health-beauty" },
];

const SLIDES = [
  {
    id: "iphone-14",
    subtitle: "iPhone 14 Series",
    title: "Up to 10% off Voucher",
    cta: "Shop Now",
    href: "/category/smartphones",
    image: "/iphone.png",
    imageAlt: "iPhone 14 Pro in deep purple",
    showAppleLogo: true,
  },
  {
    id: "laptops-promo",
    subtitle: "Pro Laptops",
    title: "Upgrade Your Workstation",
    cta: "Explore Laptops",
    href: "/category/laptops",
    image: "/images/laptop.png",
    imageAlt: "Gaming and productivity laptop",
    showAppleLogo: false,
  },
  {
    id: "fragrances-promo",
    subtitle: "Luxury Scents",
    title: "Up to 20% off Fragrances",
    cta: "Shop Now",
    href: "/category/fragrances",
    image: "/images/fetured4.png",
    imageAlt: "Featured luxury perfume bottle",
    showAppleLogo: false,
  },
];

const AUTOPLAY_MS = 5000;

const ChevronRight = () => (
  <svg
    width="20"
    height="20"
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
    width="20"
    height="20"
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

const AppleLogo = () => (
  <Image
    src="/apple.png"
    alt="Apple logo"
    width={40}
    height={49}
    className="h-auto w-7 sm:w-10"
  />
);

function CategorySidebar() {
  const [openIndex, setOpenIndex] = useState(null);
  const asideRef = useRef(null);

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
      className="relative hidden h-[344px] w-[250px] shrink-0 border-r border-black/20 bg-white pr-4 lg:block xl:w-[278px]"
      onMouseLeave={() => setOpenIndex(null)}
    >
      <nav aria-label="Categories">
        <ul className="flex flex-col gap-3.5">
          {CATEGORIES.map((cat, i) => {
            const hasChildren = Boolean(cat.children?.length);
            const rowClass =
              "flex h-6 w-full items-center justify-between text-left text-base leading-6 text-black transition-colors hover:text-[#DB4444]";

            return (
              <li
                key={cat.label}
                onMouseEnter={() => setOpenIndex(hasChildren ? i : null)}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    className={`${rowClass} cursor-pointer`}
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

      {activeCategory && (
        <div className="absolute left-[236px] top-0 z-20 w-56 rounded bg-white py-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <ul className="flex flex-col">
            <li>
              <Link
                href={activeCategory.href}
                className="block px-5 py-2 text-base font-medium leading-6 text-black hover:bg-[#F5F5F5] hover:text-[#DB4444]"
                onClick={() => setOpenIndex(null)}
              >
                All {activeCategory.label}
              </Link>
            </li>
            {activeCategory.children.map((child) => (
              <li key={child.label}>
                <Link
                  href={child.href}
                  className="block px-5 py-2 text-base leading-6 text-black hover:bg-[#F5F5F5] hover:text-[#DB4444]"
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

function BannerSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const total = SLIDES.length;

  const goTo = useCallback((i) => setActive((i + total) % total), [total]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (total < 2 || paused || reduceMotion) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % total),
      AUTOPLAY_MS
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
      className="relative h-[260px] min-w-0 flex-1 overflow-hidden rounded bg-black sm:h-[310px] lg:h-[344px]"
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
            <div className="relative z-10 flex h-full max-w-[230px] flex-col justify-center px-6 sm:max-w-[330px] sm:pl-12 lg:pl-16">
              <div className="flex items-center gap-3 sm:gap-5">
                {slide.showAppleLogo && <AppleLogo />}
                <p className="text-sm leading-6 text-[#FAFAFA] sm:text-base">
                  {slide.subtitle}
                </p>
              </div>

              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[0.03em] text-[#FAFAFA] sm:mt-4 sm:text-4xl sm:leading-[46px] lg:text-[44px] lg:leading-[54px]">
                {slide.title}
              </h2>

              <Link
                href={slide.href}
                className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium leading-6 text-[#FAFAFA] sm:mt-5 sm:text-base"
              >
                <span className="border-b border-[#FAFAFA] pb-1">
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
              className="pointer-events-none absolute bottom-0 right-0 h-[210px] w-auto max-w-[55%] select-none object-contain opacity-65 sm:h-[290px] sm:opacity-90 lg:h-[330px] lg:max-w-[470px] lg:opacity-100"
            />
          </div>
        );
      })}

      {total > 1 && (
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 sm:bottom-4 sm:gap-3">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors sm:h-3 sm:w-3 ${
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

export default function Hero() {
  return (
    <section>
      <div className="container">
        {/* Mobile category quick-links */}
        <div className="flex gap-2 overflow-x-auto pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="shrink-0 rounded-full border border-black/15 bg-[#F5F5F5] px-3.5 py-1.5 text-xs font-medium text-black transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div
          className="mb-12 flex w-full gap-8 bg-white pt-4 sm:pt-6 lg:mb-[120px] lg:gap-[45px] lg:pt-10"
          aria-label="Hero"
        >
          <CategorySidebar />
          <BannerSlider />
        </div>
      </div>
    </section>
  );
}
