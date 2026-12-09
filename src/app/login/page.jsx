"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const inputClass =
  "h-[33px] w-full border-0 border-b border-b-black/40 bg-transparent pb-2 text-base leading-6 text-black outline-none transition-colors placeholder:text-black/40 focus:border-b-black";

/**
 * <Login
 *   image="/images/signup.png"
 *   onSubmit={({ email, password }) => {...}}
 *   forgotHref="/forgot-password"
 * />
 */
export default function Login({
  image = "/images/signup.png",
  onSubmit,
  forgotHref = "/forgot-password",
}) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <main
      className={`${poppins.className} mt-15 mb-[140px] flex w-full min-h-[781px] w-full bg-white text-black lg:min-h-screen`}
    >
      {/* Left image */}
      <div className="relative hidden min-w-[805px] h-[781px] shrink-0 lg:block">
        <Image
          src={image}
          alt="Shopping cart, phone and shopping bags"
          fill
          priority
          sizes="805px"
          className="rounded-r object-cover"
        />
      </div>

      {/* Right form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 lg:justify-start lg:pl-[129px] lg:pr-0">
        <div className="w-full max-w-[370px]">
          <h1
            className={`${inter.className} text-4xl font-medium leading-[30px] tracking-[0.04em]`}
          >
            Log in to Exclusive
          </h1>
          <p className="mt-6 text-base leading-6">Enter your details below</p>

          <form onSubmit={handleSubmit} className="mt-12">
            <div className="space-y-[39px]">
              <input
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email or Phone Number"
                autoComplete="username"
                required
                aria-label="Email or Phone Number"
                className={inputClass}
              />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                autoComplete="current-password"
                required
                aria-label="Password"
                className={inputClass}
              />
            </div>

            <div className="mt-10 flex items-center justify-between">
              <button
                type="submit"
                className="flex h-14 items-center justify-center rounded bg-[#DB4444] px-12 text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]"
              >
                Log In
              </button>

              <Link
                href={forgotHref}
                className="text-base leading-6 text-[#DB4444] transition-opacity hover:opacity-80"
              >
                Forget Password?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
