"use client";

import { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const cardShadow = "shadow-[0px_1px_13px_0px_rgba(0,0,0,0.05)]";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5",
};

function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconTitle({ Icon, children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DB4444] text-[#FAFAFA]">
        <Icon />
      </span>
      <h2 className="text-base font-medium leading-6">{children}</h2>
    </div>
  );
}

/** Input with a custom placeholder so the red "*" can be coloured */
function RequiredInput({ name, label, type = "text", value, onChange }) {
  return (
    <div className="relative">
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        aria-label={label}
        className="h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base leading-6 text-black outline-none focus:ring-1 focus:ring-[#DB4444]"
      />
      {!value && (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base leading-6 text-black/50">
          {label} <span className="text-[#DB4444]">*</span>
        </span>
      )}
    </div>
  );
}

const initialForm = { name: "", email: "", phone: "", message: "" };

/**
 * <Contact
 *   phone="+8801611112222"
 *   emails={["customer@exclusive.com", "support@exclusive.com"]}
 *   onSubmit={({ name, email, phone, message }) => {...}}
 * />
 */
export default function Contact({
  phone = "+8801611112222",
  emails = ["customer@exclusive.com", "support@exclusive.com"],
  onSubmit,
}) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
    setForm(initialForm);
  };

  return (
    <section
      className={`${poppins.className} mt-20 mb-[140px] mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-10 text-black xl:px-0`}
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
          <span className="text-black">Contact</span>
        </nav>

        <div className="mt-20 flex flex-col gap-[30px] lg:flex-row">
          {/* Info card */}
          <div
            className={`${cardShadow} w-full rounded bg-white px-[34px] py-10 lg:h-[457px] lg:w-[340px] lg:shrink-0`}
          >
            <IconTitle Icon={PhoneIcon}>Call To Us</IconTitle>
            <p className="mt-6 text-sm leading-[21px]">
              We are available 24/7, 7 days a week.
            </p>
            <p className="mt-4 text-sm leading-[21px]">Phone: {phone}</p>

            <hr className="mt-8 border-0 border-t border-black/40" />

            <div className="mt-8">
              <IconTitle Icon={MailIcon}>Write To US</IconTitle>
            </div>
            <p className="mt-6 text-sm leading-[21px]">
              Fill out our form and we will contact you within 24 hours.
            </p>
            {emails.map((email) => (
              <p key={email} className="mt-4 text-sm leading-[21px]">
                Emails: {email}
              </p>
            ))}
          </div>

          {/* Message form */}
          <form
            onSubmit={handleSubmit}
            className={`${cardShadow} w-full rounded bg-white px-8 pb-10 pt-10 lg:h-[457px] lg:w-[800px]`}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <RequiredInput
                name="name"
                label="Your Name"
                value={form.name}
                onChange={handleChange}
              />
              <RequiredInput
                name="email"
                label="Your Email"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
              <RequiredInput
                name="phone"
                label="Your Phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Massage"
              aria-label="Your Message"
              className="mt-8 h-[207px] w-full resize-none rounded bg-[#F5F5F5] px-4 pt-3.5 text-base leading-6 text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#DB4444]"
            />

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                className="flex h-14 items-center justify-center rounded bg-[#DB4444] px-12 text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]"
              >
                Send Massage
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
