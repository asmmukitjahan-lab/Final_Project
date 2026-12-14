"use client";

import Link from "next/link";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { Stars } from "@/app/components/common/ProductCard";

export default function ReviewsPage() {
  const { reviews } = useAuth();

  return (
    <AccountShell active="My Reviews" breadcrumbLabel="My Reviews">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
          My Reviews ({reviews.length})
        </h1>

        {reviews.length === 0 ? (
          <div className="mt-8 text-center">
            <p className="text-sm text-black/60">
              You haven&apos;t posted any product reviews yet.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded border border-black/15 p-4 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/product/${rev.productId}`}
                    className="font-semibold hover:text-[#DB4444]"
                  >
                    {rev.productName}
                  </Link>
                  <Stars rating={rev.rating} size={15} />
                </div>
                <p className="mt-2 text-black/75">{rev.comment}</p>
                <p className="mt-1 text-xs text-black/40">{rev.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AccountShell>
  );
}
