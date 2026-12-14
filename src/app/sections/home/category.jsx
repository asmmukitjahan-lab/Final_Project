"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

// Fake API (no key needed). Returns: [{ slug, name, url }, ...]
const API_URL = "https://dummyjson.com/products/categories";

/* ---------- icons (the API gives no icons, so we match by slug) ---------- */

const iconProps = {
  viewBox: "0 0 56 56",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-14 w-14",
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

/* ---------- helpers ---------- */

// The API may return strings OR { slug, name } objects — handle both.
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
 * <Category
 *   apiUrl="https://dummyjson.com/products/categories"
 *   limit={12}                         // optional: show only the first 12
 *   defaultActive="smartphones"        // optional: slug highlighted at first
 *   onSelect={(category) => {}}        // { slug, name }
 *   basePath="/category"               // card click opens /category/<slug>
 * />
 */
export default function Category({
  apiUrl = API_URL,
  limit,
  defaultActive = null,
  onSelect,
  basePath = "/category",
}) {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [reloadKey, setReloadKey] = useState(0);
  const [active, setActive] = useState(defaultActive);
  const trackRef = useRef(null);

  // Load categories from the fake API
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
    trackRef.current?.scrollBy({ left: dir * 200, behavior: "smooth" });

  const select = (category) => {
    setActive(category.slug);
    onSelect?.(category);
  };

  return (
    <section
      className={`${poppins.className} mt-10 mb-10 mx-auto w-full max-w-[1170px] bg-white px-4 text-black xl:px-0`}
    >
      {/* Label */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <span className="text-base font-semibold leading-5 text-[#DB4444]">
          Categories
        </span>
      </div>

      {/* Title + arrows */}
      <div className="mt-5 flex items-center justify-between">
        <h2
          className={`${inter.className} text-4xl font-semibold leading-[48px] tracking-[0.04em]`}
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
        className="mt-[60px] flex gap-[30px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Loading skeleton */}
        {status === "loading" &&
          Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-[145px] w-[170px] shrink-0 animate-pulse rounded bg-[#F5F5F5]"
              aria-hidden="true"
            />
          ))}

        {/* Error */}
        {status === "error" && (
          <div className="flex h-[145px] w-full flex-col items-center justify-center gap-3 rounded border border-black/30 text-center">
            <p className="text-base leading-6">
              Could not load categories. Please check your internet.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("loading");
                setReloadKey((k) => k + 1);
              }}
              className="rounded bg-[#DB4444] px-6 py-2 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
            >
              Try again
            </button>
          </div>
        )}

        {/* Real cards */}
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
                className={`flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center gap-4 rounded border px-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] ${
                  isActive
                    ? "border-[#DB4444] bg-[#DB4444] text-[#FAFAFA]"
                    : "border-black/30 bg-transparent text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]"
                }`}
              >
                <Icon />
                <span className="line-clamp-2 text-center text-base capitalize leading-6">
                  {category.name}
                </span>
              </Link>
            );
          })}
      </div>
    </section>
  );
}
