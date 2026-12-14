"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";
import Button from "../components/common/commonbutton";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const breadcrumb = [
  { label: "Account", href: "/account" },
  { label: "My Account", href: "/account" },
  { label: "Product", href: "/shop" },
  { label: "View Cart", href: "/cart" },
  { label: "CheckOut" },
];

const fields = [
  {
    name: "firstName",
    label: "First Name",
    required: true,
    type: "text",
    autoComplete: "given-name",
  },
  {
    name: "companyName",
    label: "Company Name",
    type: "text",
    autoComplete: "organization",
  },
  {
    name: "street",
    label: "Street Address",
    required: true,
    type: "text",
    autoComplete: "street-address",
  },
  {
    name: "apartment",
    label: "Apartment, floor, etc. (optional)",
    type: "text",
    autoComplete: "address-line2",
  },
  {
    name: "town",
    label: "Town/City",
    required: true,
    type: "text",
    autoComplete: "address-level2",
  },
  {
    name: "phone",
    label: "Phone Number",
    required: true,
    type: "tel",
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "Email Address",
    required: true,
    type: "email",
    autoComplete: "email",
  },
];

const initialForm = Object.fromEntries(fields.map((f) => [f.name, ""]));

function PaymentLogos() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      {/* bKash */}
      <span className="text-[11px] font-semibold italic leading-none text-[#E2136E]">
        bKash
      </span>
      {/* VISA */}
      <span className="text-base font-extrabold italic leading-none tracking-tight text-[#1A1F71]">
        VISA
      </span>
      {/* Mastercard */}
      <span className="relative block h-5 w-8">
        <span className="absolute left-0 top-0 h-5 w-5 rounded-full bg-[#EB001B]" />
        <span className="absolute right-0 top-0 h-5 w-5 rounded-full bg-[#F79E1B]/90" />
      </span>
      {/* Nagad */}
      <span className="flex items-center gap-1">
        <span className="h-4 w-4 rounded-full bg-[#F6921E]" />
        <span className="text-[9px] font-semibold leading-none text-[#ED1C24]">
          নগদ
        </span>
      </span>
    </div>
  );
}

function Radio({ checked }) {
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-black ${
        checked ? "p-[3px]" : ""
      }`}
    >
      {checked && <span className="h-full w-full rounded-full bg-black" />}
    </span>
  );
}

/**
 * <Checkout onPlaceOrder={({ billing, payment, items, total }) => {...}} />
 * The order summary comes from the shared cart (useCart).
 */
export default function Checkout({ onPlaceOrder, onApplyCoupon }) {
  const { items, subtotal } = useCart();

  const [form, setForm] = useState(initialForm);
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [saveInfo, setSaveInfo] = useState(true);

  const shipping = 0;
  const total = subtotal + shipping;

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder?.({ billing: form, payment, items, total, saveInfo });
  };

  return (
    <section
      className={`${poppins.className} mt-20 mb-[140px] mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-12 text-black xl:px-0`}
    >
      <div className="container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-sm leading-[21px]"
        >
          {breadcrumb.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-3">
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-black/50 transition-colors hover:text-black"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-black">{crumb.label}</span>
              )}
              {i < breadcrumb.length - 1 && (
                <span className="text-black/50">/</span>
              )}
            </span>
          ))}
        </nav>

        <h1
          className={`${inter.className} mt-20 text-4xl font-medium leading-[30px] tracking-[0.04em]`}
        >
          Billing Details
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col justify-between gap-16 lg:flex-row"
        >
          {/* Billing form */}
          <div className="w-full lg:w-[470px]">
            <div className="space-y-8">
              {fields.map((f) => (
                <div key={f.name}>
                  <label
                    htmlFor={f.name}
                    className="block text-base leading-6 text-black/40"
                  >
                    {f.label}
                    {f.required && <span className="text-[#DB4444]">*</span>}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    value={form[f.name]}
                    onChange={handleChange}
                    required={f.required}
                    autoComplete={f.autoComplete}
                    className="mt-2 h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base leading-6 text-black outline-none focus:ring-1 focus:ring-[#DB4444]"
                  />
                </div>
              ))}
            </div>

            <label className="mt-6 flex cursor-pointer items-center gap-4 text-base leading-6">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="peer sr-only"
              />
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#DB4444] ${
                  saveInfo
                    ? "border-2 border-[#DB4444] bg-[#DB4444]"
                    : "border-2 border-black/40 bg-transparent"
                }`}
              >
                {saveInfo && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="#FAFAFA"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                )}
              </span>
              Save this information for faster check-out next time
            </label>
          </div>

          {/* Order summary */}
          <div className="w-full lg:mt-8 lg:w-[527px]">
            <div className="w-full lg:w-[424px]">
              {/* Items */}
              <ul className="space-y-8">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center gap-6">
                    <div className="relative h-[54px] w-[54px] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="54px"
                        className="object-contain"
                      />
                    </div>
                    <span className="flex-1 text-base leading-6">
                      {item.name}
                    </span>
                    <span className="text-base leading-6">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="mt-8">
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

              {/* Payment method */}
              <div className="mt-8 space-y-8">
                <label className="flex cursor-pointer items-center gap-4 text-base leading-6">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={payment === "bank"}
                    onChange={() => setPayment("bank")}
                    className="sr-only"
                  />
                  <Radio checked={payment === "bank"} />
                  <span className="flex-1">Bank</span>
                  <PaymentLogos />
                </label>

                <label className="flex cursor-pointer items-center gap-4 text-base leading-6">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={payment === "cod"}
                    onChange={() => setPayment("cod")}
                    className="sr-only"
                  />
                  <Radio checked={payment === "cod"} />
                  Cash on delivery
                </label>
              </div>
            </div>

            {/* Coupon */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    onApplyCoupon?.(coupon);
                  }
                }}
                placeholder="Coupon Code"
                aria-label="Coupon Code"
                className="h-14 w-full rounded border border-black bg-transparent px-6 text-base leading-6 text-black outline-none placeholder:text-black/40 focus:border-[#DB4444] sm:w-[300px]"
              />
              <Button
                type="button"
                onClick={() => onApplyCoupon?.(coupon)}
                className="cursor-pointer"
              >
                Apply Coupon
              </Button>
            </div>

            <Button type="submit" className="mt-8 cursor-pointer">
              Place Order
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
