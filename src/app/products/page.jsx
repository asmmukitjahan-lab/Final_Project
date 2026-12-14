"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { API, toCard } from "@/app/data/dummyjson";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const defaultCategories = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const defaultColors = [
  { name: "Color 1", value: "#000000" },
  { name: "Color 2", value: "#FF0000" },
  { name: "Color 3", value: "#00FF66" },
];

const baseProducts = [
  {
    name: "AK-900 Wired Keyboard",
    image: "/images/keyboard.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    name: "IPS LCD Gaming Monitor",
    image: "/images/monitor.png",
    discount: 30,
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    name: "RGB liquid CPU Cooler",
    image: "/images/cooler.png",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
];

// 36 demo items = 4 pages of 9
const defaultProducts = Array.from({ length: 36 }, (_, i) => ({
  ...baseProducts[i % baseProducts.length],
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

/**
 * Card: { id, name, image, price, oldPrice?, discount?, rating, reviews }
 */
export function ShopCard({ product }) {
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
            aria-label={`View ${product.name}`}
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
        <Link href={`/product/${product.id}`} className="hover:text-[#DB4444]">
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

/**
 * <ShopProducts
 *   products={[...]}
 *   categories={["Electronics", ...]}
 *   colors={[{ name: "Color 1", value: "#000" }]}
 *   perPage={9}
 *   onCategoryChange={(category) => {}}
 *   onColorChange={(color) => {}}
 * />
 */
function ShopProducts({
  products = defaultProducts,
  categories = defaultCategories,
  colors = defaultColors,
  perPage: initialPerPage = 9,
  showOptions = [6, 9, 12],
  onCategoryChange,
  onColorChange,
}) {
  const [perPage, setPerPage] = useState(initialPerPage);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(null);
  const [color, setColor] = useState(null);

  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;
  const pages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const visible = filteredProducts.slice((page - 1) * perPage, page * perPage);

  const pickCategory = (c) => {
    setCategory(c);
    setPage(1);
    onCategoryChange?.(c);
  };
  const pickColor = (c) => {
    setColor(c.name);
    onColorChange?.(c);
  };

  return (
    <section
      className={`${poppins.className} mx-auto w-full max-w-[1170px] bg-white mt-20 mb-[140px] text-black xl:px-0`}
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 text-sm leading-[21px]"
      >
        <Link href="/" className="text-black/50 transition-colors hover:text-black">
          home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">shop</span>
      </nav>

      <div className="mt-[52px] flex flex-col gap-10 lg:flex-row lg:gap-0">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-[280px]">
          <h2 className="text-xl font-semibold leading-7">Shop by Category</h2>
          <ul className="mt-4 space-y-4">
            {categories.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => pickCategory(c)}
                  aria-pressed={category === c}
                  className={`text-left text-base leading-6 transition-colors hover:text-[#DB4444] ${
                    category === c ? "text-[#DB4444]" : "text-black"
                  }`}
                >
                  {c.replace(/-/g, " ")}
                </button>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-xl font-semibold leading-7">Shop by Color</h2>
          <ul className="mt-5 space-y-6">
            {colors.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => pickColor(c)}
                  aria-pressed={color === c.name}
                  className="flex items-center gap-2.5 text-sm leading-6 text-black/50 transition-colors hover:text-black"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: c.value }}
                  />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Products */}
        <div className="w-full lg:w-[870px]">
          {/* Show */}
          <div className="flex h-7 items-center justify-end gap-3 lg:pr-[13px]">
            <label htmlFor="show" className="text-sm leading-[21px]">
              Show :
            </label>
            <select
              id="show"
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="h-7 w-[97px] cursor-pointer appearance-none rounded-sm border border-black/30 bg-white text-center text-sm leading-[21px] outline-none [text-align-last:center] focus:border-black"
            >
              {showOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-[repeat(auto-fill,270px)] justify-center gap-x-[30px] gap-y-9 lg:justify-start">
            {visible.map((product) => (
              <ShopCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <nav aria-label="Pagination" className="mt-9 flex flex-wrap gap-2.5">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={page === n ? "page" : undefined}
                className={`flex h-6 w-14 items-center justify-center text-sm leading-[21px] text-[#FAFAFA] transition-colors ${
                  page === n ? "bg-[#DB4444]" : "bg-black hover:bg-[#DB4444]"
                }`}
              >
                {n}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

export default function ProductsPage() {
  const [data, setData] = useState({
    status: "loading",
    products: [],
    categories: [],
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      fetch(`${API}/products?limit=0`, { signal: controller.signal }),
      fetch(`${API}/products/categories`, { signal: controller.signal }),
    ])
      .then(async ([productsRes, categoriesRes]) => {
        if (!productsRes.ok) {
          throw new Error(`Failed to load products: ${productsRes.status}`);
        }
        if (!categoriesRes.ok) {
          throw new Error(`Failed to load categories: ${categoriesRes.status}`);
        }

        const [productsData, categoriesData] = await Promise.all([
          productsRes.json(),
          categoriesRes.json(),
        ]);
        if (!Array.isArray(productsData.products) || !Array.isArray(categoriesData)) {
          throw new Error("The shop API returned an invalid response.");
        }

        setData({
          status: "ready",
          products: productsData.products.map(toCard),
          categories: categoriesData.map((item) =>
            typeof item === "string"
              ? { slug: item, name: item.replace(/-/g, " ") }
              : item
          ),
        });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setData((current) => ({ ...current, status: "error" }));
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  if (data.status === "loading") {
    return <p className="py-24 text-center">Loading products...</p>;
  }

  if (data.status === "error") {
    return (
      <div className="py-24 text-center" role="alert">
        <p>Could not load products. Please check your connection.</p>
        <button
          type="button"
          onClick={() => {
            setData((current) => ({ ...current, status: "loading" }));
            setReloadKey((key) => key + 1);
          }}
          className="mt-4 rounded bg-[#DB4444] px-6 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <ShopProducts
      products={data.products}
      categories={data.categories.map((category) => category.slug)}
    />
  );
}
