"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Poppins } from "next/font/google";
import { API, toCard } from "@/app/data/dummyjson";
import ProductCard from "@/app/components/common/ProductCard";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const defaultColors = [
  { name: "Black", value: "#000000" },
  { name: "Red", value: "#DB4444" },
  { name: "Green", value: "#00FF66" },
  { name: "Blue", value: "#A0BCE0" },
];

function ShopProducts({ products, categories }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? null;

  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(initialCategory);
  const [color, setColor] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchInput(searchParams.get("q") ?? "");
    const catParam = searchParams.get("category");
    setCategory(catParam || null);
    setPage(1);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    let list = products;

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      );
    }

    if (category) {
      list = list.filter((p) => p.category === category);
    }

    if (color) {
      list = list.filter((p) => p.colors?.some((c) => c.name === color));
    }

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "discount")
      sorted.sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0));

    return sorted;
  }, [products, searchInput, category, color, sortBy]);

  const pages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(page, pages);
  const visible = filteredProducts.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const pickCategory = (c) => {
    setCategory((prev) => (prev === c ? null : c));
    setPage(1);
    setFiltersOpen(false);
  };

  const pickColor = (c) => {
    setColor((prev) => (prev === c.name ? null : c.name));
    setPage(1);
    setFiltersOpen(false);
  };

  const resetFilters = () => {
    setCategory(null);
    setColor(null);
    setSortBy("featured");
    setSearchInput("");
    setPage(1);
    if (searchParams.toString()) {
      router.push("/products");
    }
  };

  const hasActiveFilters = Boolean(category || color || searchInput.trim() || sortBy !== "featured");

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        {/* Breadcrumb + mobile filter toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-sm leading-[21px]"
          >
            <Link
              href="/"
              className="text-black/50 transition-colors hover:text-black"
            >
              Home
            </Link>
            <span className="text-black/50">/</span>
            <span className="text-black">Shop</span>
          </nav>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded border border-black/30 px-4 py-2 text-sm font-medium lg:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            {filtersOpen ? "Hide Filters" : "Filters"}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-10 lg:mt-[52px] lg:flex-row lg:gap-8">
          {/* Sidebar */}
          <aside
            className={`w-full shrink-0 lg:block lg:w-[250px] xl:w-[270px] ${
              filtersOpen ? "block rounded border border-black/15 p-4 lg:border-0 lg:p-0" : "hidden"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold leading-7 sm:text-xl">
                Shop by Category
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#DB4444] underline"
                >
                  Reset
                </button>
              )}
            </div>

            <ul className="mt-4 max-h-80 space-y-2.5 overflow-y-auto pr-2 lg:max-h-none">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setCategory(null);
                    setPage(1);
                    setFiltersOpen(false);
                  }}
                  className={`cursor-pointer text-left text-sm leading-6 transition-colors hover:text-[#DB4444] sm:text-base ${
                    category === null
                      ? "font-medium text-[#DB4444]"
                      : "text-black"
                  }`}
                >
                  All Categories
                </button>
              </li>
              {categories.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => pickCategory(c)}
                    aria-pressed={category === c}
                    className={`cursor-pointer text-left text-sm capitalize leading-6 transition-colors hover:text-[#DB4444] sm:text-base ${
                      category === c
                        ? "font-medium text-[#DB4444]"
                        : "text-black"
                    }`}
                  >
                    {c.replace(/-/g, " ")}
                  </button>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-lg font-semibold leading-7 sm:mt-10 sm:text-xl">
              Shop by Color
            </h2>
            <ul className="mt-4 flex flex-wrap gap-4 lg:flex-col lg:space-y-2 lg:gap-0">
              {defaultColors.map((c) => (
                <li key={c.name}>
                  <button
                    type="button"
                    onClick={() => pickColor(c)}
                    aria-pressed={color === c.name}
                    className={`flex cursor-pointer items-center gap-2.5 text-sm leading-6 transition-colors hover:text-black ${
                      color === c.name
                        ? "font-semibold text-[#DB4444]"
                        : "text-black/60"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-black/20"
                      style={{ backgroundColor: c.value }}
                    />
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Products */}
          <div className="min-w-0 flex-1">
            {/* Toolbar: Search + Sort + Show */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-2">
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter products..."
                  aria-label="Filter products"
                  className="h-9 w-full rounded border border-black/25 px-3 text-sm outline-none focus:border-black sm:max-w-xs"
                />
                <span className="shrink-0 text-xs text-black/50 sm:text-sm">
                  {filteredProducts.length} items
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm">
                    Sort:
                  </label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setPage(1);
                    }}
                    className="h-9 cursor-pointer rounded border border-black/30 bg-white px-2.5 text-sm outline-none focus:border-black"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="discount">Biggest Discount</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="show" className="text-sm">
                    Show:
                  </label>
                  <select
                    id="show"
                    value={perPage}
                    onChange={(e) => {
                      setPerPage(Number(e.target.value));
                      setPage(1);
                    }}
                    className="h-9 w-20 cursor-pointer rounded border border-black/30 bg-white px-2 text-center text-sm outline-none focus:border-black"
                  >
                    {[6, 9, 12, 18].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Grid */}
            {visible.length === 0 ? (
              <div className="mt-12 rounded border border-black/10 bg-[#F5F5F5]/50 py-16 text-center">
                <p className="text-lg font-medium">No products found</p>
                <p className="mt-2 text-sm text-black/60">
                  Try clearing your search or category filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
                {visible.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {pages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-10 flex flex-wrap justify-center gap-2 sm:justify-start"
              >
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setPage(n);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    aria-current={safePage === n ? "page" : undefined}
                    className={`flex h-8 min-w-10 cursor-pointer items-center justify-center rounded px-3 text-sm text-[#FAFAFA] transition-colors ${
                      safePage === n
                        ? "bg-[#DB4444]"
                        : "bg-black hover:bg-[#DB4444]"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsContent() {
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
        if (
          !Array.isArray(productsData.products) ||
          !Array.isArray(categoriesData)
        ) {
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
    return (
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-[240px] rounded bg-[#F5F5F5]" />
              <div className="mt-4 h-5 w-3/4 rounded bg-[#F5F5F5]" />
              <div className="mt-2 h-5 w-1/3 rounded bg-[#F5F5F5]" />
            </div>
          ))}
        </div>
      </div>
    );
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

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center">Loading shop...</p>}>
      <ProductsContent />
    </Suspense>
  );
}
