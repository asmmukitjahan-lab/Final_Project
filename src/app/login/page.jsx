"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter, Poppins } from "next/font/google";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const inputClass =
  "h-10 w-full border-0 border-b border-b-black/40 bg-transparent pb-2 text-base leading-6 text-black outline-none transition-colors placeholder:text-black/40 focus:border-b-black";

export default function Login({
  image = "/images/signup.png",
  onSubmit,
  forgotHref = "/forgot-password",
}) {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(form);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const user = await login(form);
      showToast(`Welcome back, ${user.firstName || user.username}!`);
      router.push("/account");
    } catch (err) {
      setError(err.message || "Could not sign in.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setForm({ email: "emilys", password: "emilyspass" });
    setError("");
  };

  return (
    <section
      className={`${poppins.className} flex w-full bg-white py-10 text-black lg:min-h-[781px] lg:py-16`}
    >
      {/* Left image */}
      <div className="relative hidden w-1/2 max-w-[805px] shrink-0 lg:block">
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
      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:justify-start lg:pl-16 xl:pl-[129px]">
        <div className="w-full max-w-[370px]">
          <h1
            className={`${inter.className} text-2xl font-medium leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[38px]`}
          >
            Log in to Exclusive
          </h1>
          <p className="mt-4 text-sm leading-6 sm:mt-6 sm:text-base">
            Enter your details below
          </p>

          <form onSubmit={handleSubmit} className="mt-8 sm:mt-12">
            <div className="space-y-8 sm:space-y-[39px]">
              <input
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email or Username (e.g. emilys)"
                autoComplete="username"
                required
                aria-label="Email or Username"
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

            {error && (
              <p role="alert" className="mt-4 text-sm text-[#DB4444]">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:mt-10">
              <button
                type="submit"
                disabled={loading}
                className="flex h-12 cursor-pointer items-center justify-center rounded bg-[#DB4444] px-10 text-sm font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] disabled:opacity-60 sm:h-14 sm:px-12 sm:text-base"
              >
                {loading ? "Logging in..." : "Log In"}
              </button>

              <Link
                href={forgotHref}
                className="text-sm leading-6 text-[#DB4444] transition-opacity hover:opacity-80 sm:text-base"
              >
                Forget Password?
              </Link>
            </div>
          </form>

          <div className="mt-6 rounded border border-black/15 bg-[#F5F5F5] p-3 text-xs text-black/75">
            <p className="font-medium text-black">DummyJSON Test Account:</p>
            <p className="mt-1">
              Username: <code>emilys</code> / Password: <code>emilyspass</code>
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 cursor-pointer font-semibold text-[#DB4444] underline"
            >
              Use Demo Credentials
            </button>
          </div>

          <p className="mt-6 flex items-center justify-center gap-3 text-sm text-black/70 sm:text-base">
            <span>New to Exclusive?</span>
            <Link
              href="/signup"
              className="border-b border-black/50 pb-0.5 font-medium text-black hover:border-[#DB4444] hover:text-[#DB4444]"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
