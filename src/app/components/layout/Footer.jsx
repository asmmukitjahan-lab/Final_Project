"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/common/toastcontext";

/* ---------- Placeholder QR code ---------- */
const QR_SIZE = 29;

const buildQrPath = () => {
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const finderOrigins = [
    [0, 0],
    [QR_SIZE - 7, 0],
    [0, QR_SIZE - 7],
  ];

  const isDark = (x, y) => {
    for (const [ox, oy] of finderOrigins) {
      const i = x - ox;
      const j = y - oy;
      if (i >= -1 && i <= 7 && j >= -1 && j <= 7) {
        if (i < 0 || i > 6 || j < 0 || j > 6) return false;
        return (
          i === 0 ||
          i === 6 ||
          j === 0 ||
          j === 6 ||
          (i >= 2 && i <= 4 && j >= 2 && j <= 4)
        );
      }
    }
    const ax = x - (QR_SIZE - 9);
    const ay = y - (QR_SIZE - 9);
    if (ax >= 0 && ax <= 4 && ay >= 0 && ay <= 4) {
      return (
        ax === 0 || ax === 4 || ay === 0 || ay === 4 || (ax === 2 && ay === 2)
      );
    }
    if (y === 6) return x % 2 === 0;
    if (x === 6) return y % 2 === 0;
    return rand() > 0.5;
  };

  let d = "";
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      if (isDark(x, y)) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
};

const QR_PATH = buildQrPath();

const accountLinks = [
  { label: "My Account", path: "/account" },
  { label: "Login / Register", path: "/login" },
  { label: "Cart", path: "/cart" },
  { label: "Wishlist", path: "/wishlist" },
  { label: "Shop", path: "/products" },
];
const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Categories", path: "/category" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    showToast("Subscribed! Use code SAVE10 for 10% off your first order.");
    setEmail("");
  };

  return (
    <footer className="w-full bg-black font-['Poppins'] text-white">
      <div className="container">
        <div className="pb-10 pt-12 sm:pt-16 lg:pb-[60px] lg:pt-20">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[304px_262px_210px_196px_198px] xl:gap-0">
            {/* Column 1: Brand + Subscribe */}
            <div>
              <h2 className="font-['Inter'] text-2xl font-bold leading-7 tracking-[0.03em]">
                Exclusive
              </h2>
              <h3 className="mt-5 text-xl font-medium leading-7">Subscribe</h3>
              <p className="mt-4 text-base leading-6 sm:mt-6">
                Get 10% off your first order
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-4 flex h-12 w-full max-w-[240px] items-center rounded border-[1.5px] border-white px-4"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for newsletter"
                  className="w-full min-w-0 bg-transparent text-sm leading-6 text-white outline-none placeholder:text-white/50 sm:text-base"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="ml-2 shrink-0 cursor-pointer"
                >
                  <Image
                    src="/iconfooter.png"
                    alt="Subscribe"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </button>
              </form>
            </div>

            {/* Column 2: Support */}
            <div>
              <h3 className="text-xl font-medium leading-7">Support</h3>
              <div className="mt-4 flex flex-col gap-3 text-base leading-6 sm:mt-6 sm:gap-4">
                <p className="max-w-[200px]">
                  111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                </p>
                <a
                  href="mailto:exclusive@gmail.com"
                  className="hover:underline"
                >
                  exclusive@gmail.com
                </a>
                <a href="tel:+88015888889999" className="hover:underline">
                  +88015-88888-9999
                </a>
              </div>
            </div>

            {/* Column 3: Account */}
            <div>
              <h3 className="text-xl font-medium leading-7">Account</h3>
              <ul className="mt-4 flex flex-col gap-3 text-base leading-6 sm:mt-6 sm:gap-4">
                {accountLinks.map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Quick Link */}
            <div>
              <h3 className="text-xl font-medium leading-7">Quick Link</h3>
              <ul className="mt-4 flex flex-col gap-3 text-base leading-6 sm:mt-6 sm:gap-4">
                {quickLinks.map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Download App */}
            <div>
              <h3 className="text-xl font-medium leading-7">Download App</h3>
              <p className="mt-4 text-xs font-medium leading-4 text-white/70 sm:mt-6">
                Save $3 with App New User Only
              </p>

              <div className="mt-2.5 flex gap-2.5">
                <div className="h-20 w-20 shrink-0 bg-white">
                  <svg
                    viewBox="-0.5 -0.5 30 30"
                    className="h-full w-full"
                    shapeRendering="crispEdges"
                    aria-label="QR code"
                  >
                    <path d={QR_PATH} fill="#000" />
                  </svg>
                </div>

                <div className="mt-0.5 flex flex-col gap-2.5">
                  <a
                    href="https://play.google.com/store"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-8 w-[106px] items-center gap-1 rounded-md border border-[#A6A6A6] pl-1.5 transition-colors hover:border-white"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      className="shrink-0"
                    >
                      <polygon points="3,1.5 13,12 3,22.5" fill="#00A0FF" />
                      <polygon
                        points="3,1.5 13,12 16.5,8.5 5.5,2.2"
                        fill="#00E676"
                      />
                      <polygon
                        points="3,22.5 13,12 16.5,15.5 5.5,21.8"
                        fill="#FF3A44"
                      />
                      <polygon
                        points="16.5,8.5 21,11 21,13 16.5,15.5 13,12"
                        fill="#FFD500"
                      />
                    </svg>
                    <span className="flex flex-col">
                      <span className="text-[5.5px] font-normal uppercase leading-none">
                        Get it on
                      </span>
                      <span className="mt-0.5 text-xs font-normal leading-none">
                        Google Play
                      </span>
                    </span>
                  </a>

                  <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-8 w-[106px] items-center gap-2 rounded-md border border-[#A6A6A6] pl-2 transition-colors hover:border-white"
                  >
                    <svg
                      width="15"
                      height="18"
                      viewBox="2 0 20 24"
                      fill="#fff"
                      className="shrink-0"
                    >
                      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
                    </svg>
                    <span className="flex flex-col">
                      <span className="text-[5.5px] font-normal leading-none">
                        Download on the
                      </span>
                      <span className="mt-0.5 text-sm font-normal leading-none">
                        App Store
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-[26px] flex items-center gap-6">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#DB4444]"
                >
                  <svg {...iconProps}>
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="hover:text-[#DB4444]"
                >
                  <svg {...iconProps}>
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#DB4444]"
                >
                  <svg {...iconProps}>
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#DB4444]"
                >
                  <svg {...iconProps}>
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pb-6 pt-4">
          <p className="flex items-center justify-center gap-[7px] text-center text-sm leading-6 text-white/40 sm:text-base">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M15 9.354a4 4 0 1 0 0 5.292" />
            </svg>
            Copyright Exclusive 2026. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
