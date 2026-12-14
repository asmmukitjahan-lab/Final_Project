"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { useAuth } from "@/app/components/auth/authcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const sidebar = [
  {
    heading: "Manage My Account",
    links: [
      { label: "My Profile", href: "/account" },
      { label: "Address Book", href: "/account/address" },
      { label: "My Payment Options", href: "/account/payment" },
    ],
  },
  {
    heading: "My Orders",
    links: [
      { label: "All Orders", href: "/orders" },
      { label: "My Returns", href: "/account/returns" },
      { label: "My Cancellations", href: "/account/cancellations" },
      { label: "My Reviews", href: "/reviews" },
    ],
  },
];

export default function AccountShell({
  active = "My Profile",
  breadcrumbLabel = "My Account",
  children,
}) {
  const { user } = useAuth();
  const fullName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.username
    : "";

  const linkClass = (label) =>
    `text-sm sm:text-base leading-6 transition-colors hover:text-[#DB4444] ${
      label === active ? "font-medium text-[#DB4444]" : "text-black/60"
    }`;

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        {/* Breadcrumb + welcome */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm leading-[21px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            <Link
              href="/"
              className="text-black/50 transition-colors hover:text-black"
            >
              Home
            </Link>
            <span className="text-black/50">/</span>
            <span className="text-black">{breadcrumbLabel}</span>
          </nav>
          <p>
            Welcome!
            {fullName ? (
              <span className="text-[#DB4444]"> {fullName}</span>
            ) : (
              <Link
                href="/login"
                className="ml-2 font-medium text-[#DB4444] underline"
              >
                Sign In
              </Link>
            )}
          </p>
        </div>

        {/* Mobile quick nav */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {sidebar.flatMap((g) => g.links).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                link.label === active
                  ? "border-[#DB4444] bg-[#DB4444] text-white"
                  : "border-black/20 bg-[#F5F5F5] text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/wishlist"
            className="shrink-0 rounded-full border border-black/20 bg-[#F5F5F5] px-4 py-1.5 text-xs font-medium text-black"
          >
            My WishList
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden w-[260px] shrink-0 lg:block xl:w-[299px]">
            {sidebar.map((group, i) => (
              <div key={group.heading} className={i > 0 ? "mt-6" : ""}>
                <h2 className="text-base font-medium leading-6">
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-2 pl-6">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass(link.label)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h2 className="mt-6 text-base font-medium leading-6">
              <Link
                href="/wishlist"
                className="transition-colors hover:text-[#DB4444]"
              >
                My WishList
              </Link>
            </h2>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </section>
  );
}
