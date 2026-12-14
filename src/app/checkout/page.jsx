"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";
import Button from "../components/common/commonbutton";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const breadcrumb = [
  { label: "Account", href: "/account" },
  { label: "My Account", href: "/account" },
  { label: "Product", href: "/products" },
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
      <span className="text-[11px] font-semibold italic leading-none text-[#E2136E]">
        bKash
      </span>
      <span className="text-base font-extrabold italic leading-none tracking-tight text-[#1A1F71]">
        VISA
      </span>
      <span className="relative block h-5 w-8">
        <span className="absolute left-0 top-0 h-5 w-5 rounded-full bg-[#EB001B]" />
        <span className="absolute right-0 top-0 h-5 w-5 rounded-full bg-[#F79E1B]/90" />
      </span>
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

export default function Checkout({ onPlaceOrder, onApplyCoupon }) {
  const {
    items,
    subtotal,
    discountAmount,
    total,
    coupon: activeCoupon,
    applyCoupon,
    clearCart,
  } = useCart();
  const { user, addresses, placeOrder } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState(initialForm);
  const [payment, setPayment] = useState("cod");
  const [couponInput, setCouponInput] = useState("");
  const [saveInfo, setSaveInfo] = useState(true);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((prev) => ({
      ...prev,
      firstName: prev.firstName || user?.firstName || defaultAddr?.firstName || "",
      street: prev.street || user?.address || defaultAddr?.street || "",
      town: prev.town || defaultAddr?.town || "",
      phone: prev.phone || defaultAddr?.phone || "",
      email: prev.email || user?.email || "",
    }));
  }, [user, addresses]);

  const shipping = 0;

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleCoupon = () => {
    if (onApplyCoupon) {
      onApplyCoupon(couponInput);
      return;
    }
    const res = applyCoupon(couponInput);
    showToast(res.message, res.ok ? "success" : "error");
    if (res.ok) setCouponInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }
    if (onPlaceOrder) {
      onPlaceOrder({ billing: form, payment, items, total, saveInfo });
      return;
    }
    const order = placeOrder({
      billing: form,
      payment,
      items,
      discount: discountAmount,
      total,
    });
    clearCart();
    setPlacedOrder(order);
    showToast(`Order ${order.id} placed successfully!`);
  };

  if (placedOrder) {
    return (
      <section
        className={`${poppins.className} bg-white py-16 text-black lg:py-28`}
      >
        <div className="container max-w-2xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00FF66]/20 text-3xl text-[#00AA44]">
            ✓
          </div>
          <h1 className={`${inter.className} mt-6 text-3xl font-semibold`}>
            Order Confirmed!
          </h1>
          <p className="mt-3 text-base text-black/70">
            Thank you, <span className="font-medium">{placedOrder.billing.firstName}</span>.
            Your order <span className="font-semibold text-black">{placedOrder.id}</span>{" "}
            totaling <span className="font-semibold text-[#DB4444]">${placedOrder.total}</span>{" "}
            has been placed ({placedOrder.payment === "cod" ? "Cash on Delivery" : "Bank Payment"}).
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/orders"
              className="rounded bg-[#DB4444] px-8 py-3.5 text-sm font-medium text-white hover:bg-[#E07575]"
            >
              View My Orders
            </Link>
            <Link
              href="/products"
              className="rounded border border-black/40 px-8 py-3.5 text-sm font-medium text-black hover:bg-black hover:text-white"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs leading-[21px] sm:gap-3 sm:text-sm"
        >
          {breadcrumb.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-2 sm:gap-3">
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
          className={`${inter.className} mt-10 text-2xl font-medium leading-tight tracking-[0.04em] sm:text-4xl lg:mt-20`}
        >
          Billing Details
        </h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded border border-black/15 py-16 text-center">
            <p className="text-base text-black/60">
              Your cart is empty. Add products before checking out.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white hover:bg-[#E07575]"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col justify-between gap-12 sm:mt-12 lg:flex-row lg:gap-16"
          >
            {/* Billing form */}
            <div className="w-full lg:w-[470px]">
              <div className="space-y-6 sm:space-y-8">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label
                      htmlFor={f.name}
                      className="block text-sm leading-6 text-black/50 sm:text-base"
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
                      className="mt-2 h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm leading-6 text-black outline-none focus:ring-1 focus:ring-[#DB4444] sm:h-[50px] sm:text-base"
                    />
                  </div>
                ))}
              </div>

              <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm leading-6 sm:gap-4 sm:text-base">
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
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 sm:gap-6">
                      <div className="relative h-[54px] w-[54px] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="54px"
                          className="object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm leading-6 sm:text-base">
                          {item.name}
                        </p>
                        <p className="text-xs text-black/50">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium leading-6 sm:text-base">
                        ${Number((item.price * item.quantity).toFixed(2))}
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
                  {activeCoupon && discountAmount > 0 && (
                    <div className="flex justify-between border-b border-black/40 py-4 text-base leading-6 text-[#DB4444]">
                      <span>Discount ({activeCoupon.code}):</span>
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

                {/* Payment method */}
                <div className="mt-8 space-y-6">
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
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCoupon();
                    }
                  }}
                  placeholder="Coupon Code (SAVE10)"
                  aria-label="Coupon Code"
                  className="h-12 w-full rounded border border-black bg-transparent px-5 text-sm leading-6 text-black outline-none placeholder:text-black/40 focus:border-[#DB4444] sm:h-14 sm:w-[280px] sm:px-6 sm:text-base"
                />
                <Button
                  type="button"
                  onClick={handleCoupon}
                  className="!px-7 !py-3 text-sm sm:!px-10 sm:!py-4 sm:text-base cursor-pointer"
                >
                  Apply Coupon
                </Button>
              </div>

              <Button
                type="submit"
                className="mt-8 w-full cursor-pointer sm:w-auto"
              >
                Place Order
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
