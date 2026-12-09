"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const inputBase =
  "h-[33px] w-full border-0 border-b bg-transparent pb-2 text-base leading-6 text-black outline-none transition-colors focus:border-b-black";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

/**
 * <Signup
 *   image="/images/signup.png"
 *   onSubmit={({ name, email, password }) => {...}}
 *   onGoogleSignup={() => {...}}
 *   loginHref="/login"
 * />
 */
export default function Signup({
  image = "/images/signup.png",
  onSubmit,
  onGoogleSignup,
  loginHref = "/login",
}) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <main className={`${poppins.className} mt-15 mb-[140px] mx-auto flex w-full h-[781px] bg-white text-black lg:min-h-screen`}>
      
        {/* Left image */}
        <div className="relative hidden min-w-[805px] min-h-[781px] shrink-0 lg:block">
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
              Create an account
            </h1>
            <p className="mt-6 text-base leading-6">Enter your details below</p>

            <form onSubmit={handleSubmit} className="mt-12" noValidate={false}>
              <div className="space-y-[39px]">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                  autoComplete="name"
                  required
                  aria-label="Name"
                  className={`${inputBase} border-b-black/10 placeholder:text-black/20`}
                />
                <input
                  type="text"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email or Phone Number"
                  autoComplete="username"
                  required
                  aria-label="Email or Phone Number"
                  className={`${inputBase} border-b-black/40 placeholder:text-black/40`}
                />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  autoComplete="new-password"
                  required
                  aria-label="Password"
                  className={`${inputBase} border-b-black/40 placeholder:text-black/40`}
                />
              </div>

              <button
                type="submit"
                className="mt-10 flex h-14 w-full items-center justify-center rounded bg-[#DB4444] text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]"
              >
                Create Account
              </button>
            </form>

            <button
              type="button"
              onClick={onGoogleSignup}
              className="mt-4 flex h-14 w-full items-center justify-center gap-4 rounded border border-black/40 bg-white text-base leading-6 text-black transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <GoogleIcon />
              Sign up with Google
            </button>

            <p className="mt-[34px] flex items-center justify-center gap-4 text-base leading-6 text-black/70">
              <span>Already have account?</span>
              <Link
                href={loginHref}
                className="border-b border-black/50 pb-1 text-black/80 transition-colors hover:border-[#DB4444] hover:text-[#DB4444]"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      
    </main>
  );
}
