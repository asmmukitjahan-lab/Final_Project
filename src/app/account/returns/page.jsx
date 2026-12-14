"use client";

import Link from "next/link";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

export default function ReturnsPage() {
  const { orders, requestReturnOrder } = useAuth();
  const { showToast } = useToast();

  const returnedOrders = orders.filter((o) => o.status === "Returned");
  const eligibleOrders = orders.filter((o) => o.status === "Processing");

  return (
    <AccountShell active="My Returns" breadcrumbLabel="My Returns">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
          My Returns
        </h1>

        {returnedOrders.length === 0 ? (
          <p className="mt-4 text-sm text-black/60">
            You have no returned orders yet.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {returnedOrders.map((order) => (
              <div
                key={order.id}
                className="rounded border border-black/15 p-4 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">{order.id}</span>
                  <span className="rounded bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                    Returned
                  </span>
                </div>
                <p className="mt-1 text-black/60">
                  Date: {order.date} • Total: ${order.total}
                </p>
              </div>
            ))}
          </div>
        )}

        {eligibleOrders.length > 0 && (
          <div className="mt-8 border-t border-black/10 pt-6">
            <h2 className="text-base font-medium">Request a Return</h2>
            <div className="mt-4 space-y-3">
              {eligibleOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded border border-black/15 p-4 text-sm"
                >
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-xs text-black/60">
                      {order.items.length} item(s) • ${order.total}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      requestReturnOrder(order.id);
                      showToast(`Return requested for ${order.id}`, "info");
                    }}
                    className="cursor-pointer rounded border border-[#DB4444] px-4 py-1.5 text-xs font-medium text-[#DB4444] hover:bg-[#DB4444] hover:text-white"
                  >
                    Return Order
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {orders.length === 0 && (
          <Link
            href="/products"
            className="mt-6 inline-block rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
          >
            Browse Products
          </Link>
        )}
      </div>
    </AccountShell>
  );
}
