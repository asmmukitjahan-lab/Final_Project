"use client";
import { usePathname } from "next/navigation";
import TopHeader from "./topheader";
import AccountDrop from "../account/accountdrop";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";

const links = [
  { label: "Home", href: "/", active: true },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { totalCount: cartCount } = useCart();
  const { totalCount: wishlistCount } = useWishlist();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // console.log(isActive ("/"))
  return (
    <header className="w-full bg-white sticky top-0 z-80">
      <TopHeader />
      <div className="container">
        <div className="border-b border-b-[#000000]/30 flex h-auto w-full max-w-[1170px] items-center gap-[130px] pt-10 pb-4 font-['Poppins'] text-black">
          <div className="flex items-center gap-[160px] py-[7px]">
            {/* Logo */}
            <a
              href=""
              className="text-2xl font-bold leading-6 tracking-[0.03em]"
            >
              Exclusive
            </a>

            {/* Nav links */}
            <nav>
              <ul className="flex items justify-between items-center gap-12 text-base leading-6">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={
                        isActive(link.href)
                          ? "underline decoration-black/50 underline-offset-4"
                          : "hover:underline hover:decoration-black/50 hover:underline-offset-4"
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Search + icons */}
          <div className="flex items-center gap-6">
            {/* Search box */}
            <div className="py-3.5 flex h-[38px] w-[243px] items-center rounded bg-[#F5F5F5] pl-5 pr-3.5">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full bg-transparent text-xs leading-[18px] text-black outline-none placeholder:text-black/50"
              />
              <button
                type="button"
                aria-label="Search"
                className="shrink-0 cursor-pointer"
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
            </div>

            {/* Wishlist + Cart */}
            <div className="flex items-center gap-[16px]">
              <button
                href="/wishlist"
                aria-label="Wishlist"
                className="relative cursor-pointer"
              >
                {/* heart icon */}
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
                  <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label="Cart"
                className="flex h-8 w-8 items-center justify-center cursor-pointer"
                onClick={() => router.push("/cart")}
              >
                <svg
                  width="24"
                  height="22"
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
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <div className="relative">
                <button
                  type="button"
                  className={`flex h-8 w-8 items-center justify-center cursor-pointer rounded-full transition-colors duration-200 ${open ? "bg-[#DB4444] text-white" : "bg-transparent text-black"}`}
                  onClick={() => setOpen((v) => !v)}
                  aria-label="Account"
                >
                  <svg
                    width="24"
                    height="22"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M24 27V24.3333C24 22.9188 23.5224 21.5623 22.6722 20.5621C21.8221 19.5619 20.669 19 19.4667 19H11.5333C10.331 19 9.17795 19.5619 8.32778 20.5621C7.47762 21.5623 7 22.9188 7 24.3333V27"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke={`${open ? "white" : "black"}`}
                    />
                    <path
                      d="M21 9.5C21 11.9853 18.9853 14 16.5 14C14.0147 14 12 11.9853 12 9.5C12 7.01472 14.0147 5 16.5 5C18.9853 5 21 7.01472 21 9.5Z"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke={`${open ? "white" : "black"}`}
                    />
                  </svg>
                </button>
                {open && (
                  <AccountDrop
                    className="absolute right-0 top-full z-50 mt-2"
                    onLogout={() => console.log("logout")}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Divider */}
        {/* <div className="h-[0.5px] w-full bg-[#000000]" /> */}
      </div>
    </header>
  );
};

export default Navbar;
