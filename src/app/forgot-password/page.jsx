"use client";

import { useState } from "react";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { useToast } from "@/app/components/common/toastcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    showToast("Password reset link sent to your email!");
  };

  return (
    <section
      className={`${poppins.className} bg-white py-16 text-black lg:py-28`}
    >
      <div className="container max-w-md">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-3 text-sm"
        >
          <Link href="/" className="text-black/50 hover:text-black">
            Home
          </Link>
          <span className="text-black/50">/</span>
          <Link href="/login" className="text-black/50 hover:text-black">
            Login
          </Link>
          <span className="text-black/50">/</span>
          <span>Forgot Password</span>
        </nav>

        <div className="rounded border border-black/15 p-6 shadow-sm sm:p-8">
          <h1 className={`${inter.className} text-2xl font-semibold sm:text-3xl`}>
            Reset your password
          </h1>
          <p className="mt-3 text-sm leading-6 text-black/60">
            Enter your registered email or username and we&apos;ll send you reset instructions.
          </p>

          {sent ? (
            <div className="mt-6 rounded bg-[#F5F5F5] p-4 text-sm">
              <p className="font-medium text-black">Check your inbox</p>
              <p className="mt-1 text-black/70">
                If an account exists for <span className="font-medium">{email}</span>,
                you will receive a reset link shortly.
              </p>
              <Link
                href="/login"
                className="mt-4 inline-block rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Back to Log In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email or Username"
                aria-label="Email or Username"
                className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm outline-none focus:ring-1 focus:ring-[#DB4444]"
              />
              <button
                type="submit"
                className="h-12 w-full cursor-pointer rounded bg-[#DB4444] text-sm font-medium text-white transition-colors hover:bg-[#E07575]"
              >
                Send Reset Link
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
