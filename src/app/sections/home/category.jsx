"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const API_URL = "https://dummyjson.com/products/categories";

const iconProps = {
  viewBox: "0 0 56 56",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-10 w-10 sm:h-14 sm:w-14",
};

const PhoneIcon = () => (
  <svg {...iconProps}>
    <rect x="13" y="5" width="30" height="46" rx="3" />
    <path d="M23 9h10" />
    <circle cx="28" cy="46" r="0.8" fill="currentColor" />
  </svg>
);

const ComputerIcon = () => (
  <svg {...iconProps}>
    <rect x="6" y="9" width="44" height="32" rx="2" />
    <path d="M6 34h44" />
    <path d="M28 41v6" />
    <path d="M19 47h18" />
  </svg>
);

const SmartWatchIcon = () => (
  <svg {...iconProps}>
    <rect x="16" y="12" width="24" height="32" rx="6" />
    <rect x="21" y="5" width="14" height="7" rx="1" />
    <rect x="21" y="44" width="14" height="7" rx="1" />
    <path d="M24 30v-4M28 33v-10M32 30v-4" />
  </svg>
);

const HeadphonesIcon = () => (
  <svg {...iconProps}>
    <path d="M10 36v-6a18 18 0 0 1 36 0v6" />
    <rect x="10" y="32" width="8" height="17" rx="4" />
    <rect x="38" y="32" width="8" height="17" rx="4" />
  </svg>
);

const GamingIcon = () => (
  <svg {...iconProps}>
    <rect x="5" y="14" width="46" height="28" rx="5" />
    <path d="M14 28h10M19 23v10" />
    <circle cx="37" cy="24" r="1" fill="currentColor" />
    <circle cx="42" cy="29" r="1" fill="currentColor" />
  </svg>
);

const ShirtIcon = () => (
  <svg {...iconProps}>
    <path d="M19 7L5 15l5 9 6-3v29h24V21l6 3 5-9-14-8c-1 4-5 7-9 7s-8-3-9-7z" />
  </svg>
);

const BagIcon = () => (
  <svg {...iconProps}>
    <path d="M10 20h36l3 30H7z" />
    <path d="M19 20v-5a9 9 0 0 1 18 0v5" />
  </svg>
);

const HomeIcon = () => (
  <svg {...iconProps}>
    <path d="M6 28L28 8l22 20" />
    <path d="M12 24v26h32V24" />
    <path d="M23 50V36h10v14" />
  </svg>
);

const SparkleIcon = () => (
  <svg {...iconProps}>
    <path d="M28 6l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" />
  </svg>
);

const CarIcon = () => (
  <svg {...iconProps}>
    <path d="M8 34l5-14h30l5 14v10H8z" />
    <path d="M8 34h40" />
    <circle cx="17" cy="44" r="4" fill="#fff" />
    <circle cx="39" cy="44" r="4" fill="#fff" />
  </svg>
);

const BasketIcon = () => (
  <svg {...iconProps}>
    <path d="M6 22h44l-5 26H11z" />
    <path d="M18 22l8-12M38 22l-8-12" />
    <path d="M22 30v10M28 30v10M34 30v10" />
  </svg>
);

const TagIcon = () => (
  <svg {...iconProps}>
    <path d="M8 8h20l20 20-20 20L8 28z" />
    <circle cx="19" cy="19" r="3" />
  </svg>
);

const iconBySlug = {
  smartphones: PhoneIcon,
  "mobile-accessories": HeadphonesIcon,
  laptops: ComputerIcon,
  tablets: ComputerIcon,
  "mens-watches": SmartWatchIcon,
  "womens-watches": SmartWatchIcon,
  "sports-accessories": GamingIcon,
  tops: ShirtIcon,
  "mens-shirts": ShirtIcon,
  "womens-dresses": ShirtIcon,
  "womens-bags": BagIcon,
  furniture: HomeIcon,
  "home-decoration": HomeIcon,
  "kitchen-accessories": HomeIcon,
  beauty: SparkleIcon,
  "skin-care": SparkleIcon,
  fragrances: SparkleIcon,
  vehicle: CarIcon,
  motorcycle: CarIcon,
  groceries: BasketIcon,
};

function normalize(item) {
  if (typeof item === "string") {
    return { slug: item, name: item.replace(/-/g, " ") };
  }
  return { slug: item.slug, name: item.name ?? item.slug.replace(/-/g, " ") };
}

function ArrowButton({ direction, onClick }) {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous" : "Next"}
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

export default function Category({
  apiUrl = API_URL,
  limit,
  defaultActive = null,
  onSelect,
  basePath = "/category",
}) {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [active, setActive] = useState(defaultActive);
  const trackRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(apiUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setCategories(data.map(normalize));
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [apiUrl, reloadKey]);

  const shown = limit ? categories.slice(0, limit) : categories;

  const scroll = (dir) =>
    trackRef.current?.scrollBy({ left: dir * 220, behavior: "smooth" });

  const select = (category) => {
    setActive(category.slug);
    onSelect?.(category);
  };

  return (
    <section className={`${poppins.className} bg-white text-black`}>
      <div className="container border-b border-black/20 pb-12 pt-12 lg:pb-[70px] lg:pt-20">
        {/* Label */}
        <div className="flex items-center gap-4">
          <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <span className="text-sm font-semibold leading-5 text-[#DB4444] sm:text-base">
            Categories
          </span>
        </div>

        {/* Title + arrows */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`${inter.className} text-2xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
          >
            Browse By Category
          </h2>
          <div className="flex gap-2">
            <ArrowButton direction="left" onClick={() => scroll(-1)} />
            <ArrowButton direction="right" onClick={() => scroll(1)} />
          </div>
        </div>

        {/* Cards */}
        <div
          ref={trackRef}
          className="mt-8 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-[60px] sm:gap-[30px]"
        >
          {status === "loading" &&
            Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-[125px] w-[140px] shrink-0 animate-pulse rounded bg-[#F5F5F5] sm:h-[145px] sm:w-[170px]"
                aria-hidden="true"
              />
            ))}

          {status === "error" && (
            <div className="flex h-[145px] w-full flex-col items-center justify-center gap-3 rounded border border-black/30 p-4 text-center">
              <p className="text-sm leading-6 sm:text-base">
                Could not load categories. Please check your internet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("loading");
                  setReloadKey((k) => k + 1);
                }}
                className="rounded bg-[#DB4444] px-6 py-2 text-sm font-medium text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
              >
                Try again
              </button>
            </div>
          )}

          {status === "ready" &&
            shown.map((category) => {
              const Icon = iconBySlug[category.slug] ?? TagIcon;
              const isActive = active === category.slug;

              return (
                <Link
                  key={category.slug}
                  href={`${basePath}/${category.slug}`}
                  onClick={() => select(category)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex h-[125px] w-[140px] shrink-0 flex-col items-center justify-center gap-3 rounded border px-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] sm:h-[145px] sm:w-[170px] sm:gap-4 ${
                    isActive
                      ? "border-[#DB4444] bg-[#DB4444] text-[#FAFAFA]"
                      : "border-black/30 bg-transparent text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]"
                  }`}
                >
                  <Icon />
                  <span className="line-clamp-2 text-center text-sm capitalize leading-5 sm:text-base sm:leading-6">
                    {category.name}
                  </span>
                </Link>
              );
            })}
        </div>
      </div>
    </section>
  );
}
