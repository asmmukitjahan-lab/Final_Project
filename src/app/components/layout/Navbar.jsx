"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import TopHeader from "./topheader";
import AccountDrop from "../account/accountdrop";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";
import { API } from "@/app/data/dummyjson";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

const Navbar = () => {
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const { totalCount: cartCount } = useCart();
  const { totalCount: wishlistCount } = useWishlist();
  const { user, logout, language, setLanguage } = useAuth();
  const { showToast } = useToast();

  const accountRef = useRef(null);
  const searchRef = useRef(null);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Sync URL query into input
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  // Close menus on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAccountOpen(false);
    setMobileMenuOpen(false);
    setShowSuggestions(false);
  }, [pathname]);

  // Outside click / Escape handlers
  useEffect(() => {
    const onPointerDown = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setAccountOpen(false);
        setShowSuggestions(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Debounced live product suggestions from DummyJSON
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `${API}/products/search?q=${encodeURIComponent(trimmed)}&limit=5`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = await res.json();
        setSuggestions(data.products ?? []);
      } catch {
        /* ignore aborted requests */
      }
    }, 280);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setShowSuggestions(false);
    setMobileSearchOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    setMobileMenuOpen(false);
    showToast("Logged out successfully", "info");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <TopHeader />
      <div className="border-b border-black/20 bg-white">
        <div className="container">
          <div className="flex h-16 items-center justify-between gap-4 font-['Poppins'] text-black lg:h-20 lg:pt-2">
            {/* Left: Mobile menu toggle + Logo */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="flex h-9 w-9 items-center justify-center rounded text-black hover:bg-[#F5F5F5] lg:hidden"
              >
                {mobileMenuOpen ? (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M3 6h18M3 12h18M3 18h18" />
                  </svg>
                )}
              </button>

              <Link
                href="/"
                className="text-xl font-bold leading-6 tracking-[0.03em] sm:text-2xl"
              >
                Exclusive
              </Link>
            </div>

            {/* Center: Desktop Nav links */}
            <nav aria-label="Main navigation" className="hidden lg:block">
              <ul className="flex items-center gap-8 text-base leading-6 xl:gap-12">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={
                        isActive(link.href)
                          ? "underline decoration-black/60 underline-offset-4"
                          : "transition-colors hover:text-[#DB4444] hover:underline hover:decoration-black/50 hover:underline-offset-4"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: Search + Wishlist + Cart + Account */}
            <div className="flex items-center gap-3 sm:gap-5">
              {/* Desktop search */}
              <div ref={searchRef} className="relative hidden md:block">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex h-[38px] w-[220px] items-center rounded bg-[#F5F5F5] pl-4 pr-3 lg:w-[243px]"
                >
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="What are you looking for?"
                    aria-label="Search products"
                    className="w-full bg-transparent text-xs leading-[18px] text-black outline-none placeholder:text-black/50"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="shrink-0 cursor-pointer text-black/80 hover:text-[#DB4444]"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="7.5" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </button>
                </form>

                {/* Live suggestions dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded border border-black/10 bg-white shadow-xl">
                    <ul>
                      {suggestions.map((p) => (
                        <li key={p.id}>
                          <Link
                            href={`/product/${p.id}`}
                            onClick={() => setShowSuggestions(false)}
                            className="flex items-center gap-3 px-3 py-2 text-sm transition-colors hover:bg-[#F5F5F5]"
                          >
                            <Image
                              src={p.thumbnail}
                              alt={p.title}
                              width={36}
                              height={36}
                              className="h-9 w-9 shrink-0 rounded bg-[#F5F5F5] object-contain"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-medium text-black">
                                {p.title}
                              </p>
                              <p className="text-xs text-[#DB4444]">
                                ${p.price}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full border-t border-black/10 bg-[#F5F5F5] py-2 text-center text-xs font-medium text-black hover:text-[#DB4444]"
                    >
                      See all results for &ldquo;{query.trim()}&rdquo;
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile search toggle */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Toggle search"
                className="flex h-8 w-8 items-center justify-center rounded hover:bg-[#F5F5F5] md:hidden"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative flex h-8 w-8 items-center justify-center rounded transition-colors hover:text-[#DB4444]"
              >
                <svg
                  width="20"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DB4444] px-1 text-[11px] font-medium text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                aria-label="Cart"
                className="relative flex h-8 w-8 items-center justify-center rounded transition-colors hover:text-[#DB4444]"
              >
                <svg
                  width="22"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 1.99-1.61L23 6H6" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DB4444] px-1 text-[11px] font-medium text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Account Dropdown */}
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 ${
                    accountOpen || user
                      ? "bg-[#DB4444] text-white"
                      : "bg-transparent text-black hover:bg-[#F5F5F5]"
                  }`}
                  onClick={() => setAccountOpen((v) => !v)}
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                >
                  <svg
                    width="22"
                    height="20"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M24 27V24.3333C24 22.9188 23.5224 21.5623 22.6722 20.5621C21.8221 19.5619 20.669 19 19.4667 19H11.5333C10.331 19 9.17795 19.5619 8.32778 20.5621C7.47762 21.5623 7 22.9188 7 24.3333V27"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="currentColor"
                    />
                    <path
                      d="M21 9.5C21 11.9853 18.9853 14 16.5 14C14.0147 14 12 11.9853 12 9.5C12 7.01472 14.0147 5 16.5 5C18.9853 5 21 7.01472 21 9.5Z"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="currentColor"
                    />
                  </svg>
                </button>
                {accountOpen && (
                  <AccountDrop
                    className="absolute right-0 top-full z-50 mt-2"
                    onLogout={handleLogout}
                    onClose={() => setAccountOpen(false)}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Mobile expandable search */}
          {mobileSearchOpen && (
            <div className="pb-3 md:hidden">
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-10 w-full items-center rounded bg-[#F5F5F5] px-3"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  aria-label="Search products"
                  autoFocus
                  className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="ml-2 text-sm font-medium text-[#DB4444]"
                >
                  Search
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-black/15 bg-white shadow-md lg:hidden">
          <nav aria-label="Mobile navigation" className="container py-4">
            <ul className="flex flex-col gap-3 text-base font-medium">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded px-2 py-1.5 ${
                      isActive(link.href)
                        ? "bg-[#F5F5F5] text-[#DB4444]"
                        : "text-black hover:bg-[#F5F5F5]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/category"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded px-2 py-1.5 ${
                    isActive("/category")
                      ? "bg-[#F5F5F5] text-[#DB4444]"
                      : "text-black hover:bg-[#F5F5F5]"
                  }`}
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded px-2 py-1.5 ${
                    isActive("/blog")
                      ? "bg-[#F5F5F5] text-[#DB4444]"
                      : "text-black hover:bg-[#F5F5F5]"
                  }`}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded px-2 py-1.5 ${
                    isActive("/account")
                      ? "bg-[#F5F5F5] text-[#DB4444]"
                      : "text-black hover:bg-[#F5F5F5]"
                  }`}
                >
                  My Account
                </Link>
              </li>
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3">
              <span className="text-sm text-black/60">Language:</span>
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  showToast(`Language switched to ${e.target.value}`, "info");
                }}
                aria-label="Select language"
                className="rounded border border-black/20 bg-white px-2.5 py-1 text-sm"
              >
                {["English", "Bangla", "Deutsch", "Español"].map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
