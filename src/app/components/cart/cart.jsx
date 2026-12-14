"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "./cartcontext";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const gridCols = "grid grid-cols-[347px_323px_352px_1fr] items-center px-10";
const cardShadow = "shadow-[0px_1px_13px_0px_rgba(0,0,0,0.05)]";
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
    <div className="flex h-11 w-[72px] items-center justify-between rounded border border-black/40 px-3">
      <span className="text-base leading-6">{pad2(value)}</span>
      <div className="flex flex-col">
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onChange(value + 1)}
          className="flex h-5 w-4 items-center justify-center transition-opacity hover:opacity-60"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10l4-4 4 4" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="flex h-5 w-4 items-center justify-center transition-opacity hover:opacity-60"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/**
 * <Cart
 *   onUpdateCart={(items) => {}}
 *   onApplyCoupon={(code) => {}}
 *   shopHref="/shop"
 *   checkoutHref="/checkout"
 * />
 */
export default function Cart({
  onUpdateCart,
  onApplyCoupon,
  shopHref = "/shop",
  checkoutHref = "/checkout",
}) {
  const { items, setQuantity, removeItem } = useCart();
  const [coupon, setCoupon] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const outlineBtn =
    "flex h-14 items-center justify-center rounded border border-black/50 bg-transparent px-12 text-base font-medium leading-6 text-black transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]";
  const redBtn =
    "flex h-14 items-center justify-center rounded bg-[#DB4444] px-12 text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]";

  return (
    <section
      className={`${poppins.className} mt-20 mb-[140px] mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-6 text-black xl:px-0`}
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 text-sm leading-[21px]"
      >
        <Link href="/" className="text-black/50 transition-colors hover:text-black">
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">Cart</span>
      </nav>

      {/* Table header */}
      <div
        className={`${gridCols} ${cardShadow} mt-[83px] h-[72px] rounded text-base leading-6`}
      >
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span>Subtotal</span>
      </div>

      {/* Rows */}
      <div className="mt-10 flex flex-col gap-10">
        {items.length === 0 && (
          <p className="py-10 text-center text-base leading-6 text-black/50">
            Your cart is empty.
          </p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className={`${gridCols} ${cardShadow} h-[102px] rounded text-base leading-6`}
          >
            <div className="flex items-center gap-5">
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
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="absolute -left-2 -top-0.5 transition-transform hover:scale-110"
                >
                  <RemoveIcon />
                </button>
              </div>
              <span>{item.name}</span>
            </div>

            <span>${item.price}</span>

            <QuantityBox
              value={item.quantity}
              onChange={(q) => setQuantity(item.id, q)}
            />

            <span>${item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex items-center justify-between">
        <Link href={shopHref} className={outlineBtn}>
          Return To Shop
        </Link>
        <button
          type="button"
          onClick={() => onUpdateCart?.(items)}
          className={outlineBtn}
        >
          Update Cart
        </button>
      </div>

      {/* Coupon + Cart total */}
      <div className="mt-20 flex flex-col items-start justify-between gap-10 lg:flex-row">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onApplyCoupon?.(coupon);
          }}
          className="flex items-start gap-4"
        >
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Coupon Code"
            aria-label="Coupon Code"
            className="h-14 w-[300px] rounded border border-black bg-transparent px-6 text-base leading-6 text-black outline-none placeholder:text-black/40 focus:border-[#DB4444]"
          />
          <button type="submit" className={redBtn}>
            Apply Coupon
          </button>
        </form>

        <div className="w-full max-w-[470px] rounded border-[1.5px] border-black px-6 py-8">
          <h2 className="text-xl font-medium leading-7">Cart Total</h2>

          <div className="mt-6">
            <div className="flex justify-between border-b border-black/40 pb-4 text-base leading-6">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between border-b border-black/40 py-4 text-base leading-6">
              <span>Shipping:</span>
              <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
            </div>
            <div className="flex justify-between pt-4 text-base leading-6">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          <Link href={checkoutHref} className={`${redBtn} mt-4 ml-16 w-fit`}>
            Procees to checkout
          </Link>
        </div>
      </div>
    </section>
  );
}