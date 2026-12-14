"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function TopHeader({
  text = "Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!",
  linkText = "ShopNow",
  href = "/products",
  languages = ["English", "Bangla", "Deutsch", "Español"],
  onLanguageChange,
}) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useAuth();
  const { showToast } = useToast();
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = (lang) => {
    setLanguage(lang);
    setOpen(false);
    onLanguageChange?.(lang);
    showToast(`Language switched to ${lang}`, "info");
  };

  return (
    <div className={`${poppins.className} w-full bg-black text-[#FAFAFA]`}>
      <div className="relative mx-auto flex min-h-10 w-full max-w-[1170px] items-center justify-center px-4 py-2 md:h-12 md:py-0 xl:px-0">
        {/* Promo text */}
        <p className="text-center text-xs leading-[18px] sm:text-sm sm:leading-[21px] md:pr-28">
          {text}
          <Link
            href={href}
            className="ml-2 inline-block font-semibold underline underline-offset-[3px] transition-opacity hover:opacity-80"
          >
            {linkText}
          </Link>
        </p>

        {/* Language selector */}
        <div
          ref={menuRef}
          className="absolute right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block xl:right-0"
        >
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className="flex cursor-pointer items-center gap-2 text-sm leading-[21px]"
          >
            {language}
            <svg
              viewBox="0 0 24 24"
              className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {open && (
            <ul
              role="listbox"
              className="absolute right-0 top-full z-50 mt-1 min-w-[130px] overflow-hidden rounded bg-white py-1 text-sm text-black shadow-lg"
            >
              {languages.map((lang) => (
                <li key={lang} role="option" aria-selected={lang === language}>
                  <button
                    type="button"
                    onClick={() => select(lang)}
                    className={`w-full px-4 py-2 text-left transition-colors hover:bg-[#F5F5F5] ${
                      lang === language ? "font-semibold text-[#DB4444]" : ""
                    }`}
                  >
                    {lang}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
