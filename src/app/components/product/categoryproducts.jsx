"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { fetchCategoryProducts, prettySlug } from "@/app/data/dummyjson";
import ProductCard from "@/app/components/common/ProductCard";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

export default function CategoryProducts({ slug }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const controller = new AbortController();

    fetchCategoryProducts(slug, controller.signal)
      .then((list) => {
        setProducts(list);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [slug, reloadKey]);

  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, sortBy]);

  const name = prettySlug(slug);

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px]`}
    >
      <div className="container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-sm leading-[21px]"
        >
          <Link
            href="/"
            className="text-black/50 transition-colors hover:text-black"
          >
            Home
          </Link>
          <span className="text-black/50">/</span>
          <Link
            href="/category"
            className="text-black/50 transition-colors hover:text-black"
          >
            Categories
          </Link>
          <span className="text-black/50">/</span>
          <span className="capitalize text-black">{name}</span>
        </nav>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 sm:mt-10">
          <div>
            <h1
              className={`${inter.className} text-2xl font-semibold capitalize leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
            >
              {name}
            </h1>
            {status === "ready" && (
              <p className="mt-1 text-sm text-black/50 sm:text-base">
                {products.length} products
              </p>
            )}
          </div>

          {status === "ready" && products.length > 0 && (
            <div className="flex items-center gap-2">
              <label htmlFor="cat-sort" className="text-sm text-black/70">
                Sort by:
              </label>
              <select
                id="cat-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 rounded border border-black/30 bg-white px-3 text-sm outline-none focus:border-black"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          )}
        </div>

        <div className="mt-8 sm:mt-[60px]">
          {status === "loading" && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} aria-hidden="true">
                  <div className="h-[240px] animate-pulse rounded bg-[#F5F5F5]" />
                  <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-[#F5F5F5]" />
                  <div className="mt-2 h-6 w-1/3 animate-pulse rounded bg-[#F5F5F5]" />
                </div>
              ))}
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4 py-20 text-center">
              <p className="text-base leading-6">
                Could not load products. Please check your internet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("loading");
                  setReloadKey((k) => k + 1);
                }}
                className="rounded bg-[#DB4444] px-10 py-3.5 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
              >
                Try again
              </button>
            </div>
          )}

          {status === "ready" && sortedProducts.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-base leading-6 text-black/50">
                No products found in this category.
              </p>
              <Link
                href="/products"
                className="mt-4 inline-block rounded bg-[#DB4444] px-8 py-3 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Browse All Products
              </Link>
            </div>
          )}

          {status === "ready" && sortedProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[30px] lg:gap-y-[50px]">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
