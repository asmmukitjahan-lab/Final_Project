"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "./cartcontext";
import { useToast } from "@/app/components/common/toastcontext";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const gridCols =
  "md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center md:px-10";
const cardShadow = "shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)]";
const pad2 = (n) => String(n).padStart(2, "0");

function RemoveIcon() {
  return (
    <svg viewBox="0 0 18 18" className="h-[18px] w-[18px]" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#DB4444" />
      <path
        d="M6 6l6 6M12 6l-6 6"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function QuantityBox({ value, onChange }) {
  return (
    <div className="flex h-10 w-[72px] items-center justify-between rounded border border-black/40 px-3 sm:h-11">
      <span className="text-sm leading-6 sm:text-base">{pad2(value)}</span>
      <div className="flex flex-col">
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onChange(value + 1)}
          className="flex h-4 w-4 cursor-pointer items-center justify-center transition-opacity hover:opacity-60 sm:h-5"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 10l4-4 4 4" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="flex h-4 w-4 cursor-pointer items-center justify-center transition-opacity hover:opacity-60 sm:h-5"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Cart({
  onUpdateCart,
  onApplyCoupon,
  shopHref = "/products",
  checkoutHref = "/checkout",
}) {
  const {
    items,
    coupon,
    subtotal,
    discountAmount,
    total,
    setQuantity,
    removeItem,
    applyCoupon,
    clearCoupon,
  } = useCart();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  const shipping = 0;

  const outlineBtn =
    "flex h-12 sm:h-14 items-center justify-center rounded border border-black/50 bg-transparent px-6 sm:px-12 text-sm sm:text-base font-medium leading-6 text-black transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA] cursor-pointer";
  const redBtn =
    "flex h-12 sm:h-14 items-center justify-center rounded bg-[#DB4444] px-6 sm:px-12 text-sm sm:text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] cursor-pointer";

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (onApplyCoupon) {
      onApplyCoupon(couponInput);
      return;
    }
    const result = applyCoupon(couponInput);
    setCouponMsg(result.message);
    showToast(result.message, result.ok ? "success" : "error");
    if (result.ok) setCouponInput("");
  };

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        {/* Breadcrumb */}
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
          <span className="text-black">Cart</span>
        </nav>

        {/* Table header (desktop/tablet) */}
        <div
          className={`${gridCols} ${cardShadow} mt-10 hidden h-[72px] rounded text-base leading-6 lg:mt-[83px]`}
        >
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
        </div>

        {/* Rows */}
        <div className="mt-6 flex flex-col gap-5 sm:gap-8 md:mt-10">
          {items.length === 0 && (
            <div className="rounded border border-black/10 py-14 text-center">
              <p className="text-base leading-6 text-black/60">
                Your cart is empty.
              </p>
              <Link
                href={shopHref}
                className="mt-5 inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Start Shopping
              </Link>
            </div>
          )}

          {items.map((item) => {
            const lineSubtotal = Number(
              (item.price * item.quantity).toFixed(2)
            );
            const productHref = item.productId
              ? `/product/${item.productId}`
              : shopHref;

            return (
              <div
                key={item.id}
                className={`${gridCols} ${cardShadow} flex flex-col gap-4 rounded border border-black/5 p-4 text-sm leading-6 sm:p-5 md:min-h-[102px] md:border-0 md:py-4 md:text-base`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-[54px] w-[54px] shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="54px"
                      className="object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.id);
                        showToast(`Removed ${item.name} from cart`, "info");
                      }}
                      aria-label={`Remove ${item.name}`}
                      className="absolute -left-2 -top-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <RemoveIcon />
                    </button>
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={productHref}
                      className="line-clamp-2 font-medium hover:text-[#DB4444]"
                    >
                      {item.name}
                    </Link>
                    {(item.color || item.size) && (
                      <p className="text-xs text-black/50">
                        {[item.color, item.size].filter(Boolean).join(" • ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between md:block">
                  <span className="text-black/50 md:hidden">Price:</span>
                  <span>${item.price}</span>
                </div>

                <div className="flex items-center justify-between md:block">
                  <span className="text-black/50 md:hidden">Quantity:</span>
                  <QuantityBox
                    value={item.quantity}
                    onChange={(q) => setQuantity(item.id, q)}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-black/10 pt-2 font-medium md:block md:border-0 md:pt-0">
                  <span className="text-black/50 md:hidden">Subtotal:</span>
                  <span>${lineSubtotal}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link href={shopHref} className={outlineBtn}>
            Return To Shop
          </Link>
          <button
            type="button"
            onClick={() => {
              onUpdateCart?.(items);
              showToast("Cart synced & saved!");
            }}
            className={outlineBtn}
          >
            Update Cart
          </button>
        </div>

        {/* Coupon + Cart total */}
        <div className="mt-12 flex flex-col items-start justify-between gap-10 lg:mt-20 lg:flex-row">
          <div className="w-full lg:max-w-[530px]">
            <form
              onSubmit={handleCouponSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon Code (e.g. SAVE10)"
                aria-label="Coupon Code"
                className="h-12 w-full rounded border border-black bg-transparent px-5 text-sm leading-6 text-black outline-none placeholder:text-black/40 focus:border-[#DB4444] sm:h-14 sm:w-[300px] sm:px-6 sm:text-base"
              />
              <button type="submit" className={`${redBtn} shrink-0`}>
                Apply Coupon
              </button>
            </form>
            {couponMsg && (
              <p className="mt-2 text-xs text-black/70 sm:text-sm">
                {couponMsg}
              </p>
            )}
            <p className="mt-2 text-xs text-black/50">
              Available codes: <code className="font-semibold">SAVE10</code>,{" "}
              <code className="font-semibold">WELCOME15</code>,{" "}
              <code className="font-semibold">EXCLUSIVE20</code>
            </p>
          </div>

          <div className="w-full rounded border-[1.5px] border-black px-5 py-6 sm:px-6 sm:py-8 lg:max-w-[470px]">
            <h2 className="text-xl font-medium leading-7">Cart Total</h2>

            <div className="mt-6">
              <div className="flex justify-between border-b border-black/40 pb-4 text-base leading-6">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>

              {coupon && discountAmount > 0 && (
                <div className="flex items-center justify-between border-b border-black/40 py-4 text-base leading-6 text-[#DB4444]">
                  <span className="flex items-center gap-2">
                    Discount ({coupon.code}):
                    <button
                      type="button"
                      onClick={clearCoupon}
                      className="text-xs text-black/60 underline hover:text-black"
                    >
                      Remove
                    </button>
                  </span>
                  <span>-${discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between border-b border-black/40 py-4 text-base leading-6">
                <span>Shipping:</span>
                <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between pt-4 text-base font-semibold leading-6">
                <span>Total:</span>
                <span>${total}</span>
              </div>
            </div>

            {items.length > 0 ? (
              <Link
                href={checkoutHref}
                className={`${redBtn} mx-auto mt-6 w-full sm:w-fit`}
              >
                Proceed to checkout
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className={`${redBtn} mx-auto mt-6 w-full opacity-50 sm:w-fit`}
              >
                Proceed to checkout
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
