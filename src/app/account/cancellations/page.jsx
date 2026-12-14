"use client";

import Link from "next/link";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

export default function AccountCancellationsPage() {
  const { orders, cancelOrder } = useAuth();
  const { showToast } = useToast();

  const cancelled = orders.filter((o) => o.status === "Cancelled");
  const activeOrders = orders.filter((o) => o.status === "Processing");

  return (
    <AccountShell active="My Cancellations" breadcrumbLabel="My Cancellations">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
          My Cancellations
        </h1>

        {cancelled.length === 0 ? (
          <p className="mt-4 text-sm text-black/60">
            No cancelled orders found.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {cancelled.map((order) => (
              <div
                key={order.id}
                className="rounded border border-black/15 p-4 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">{order.id}</span>
                  <span className="rounded bg-red-100 px-2.5 py-0.5 text-xs font-medium text-[#DB4444]">
                    Cancelled
                  </span>
                </div>
                <p className="mt-1 text-black/60">
                  Date: {order.date} • Total: ${order.total}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeOrders.length > 0 && (
          <div className="mt-8 border-t border-black/10 pt-6">
            <h2 className="text-base font-medium">Cancel an Active Order</h2>
            <div className="mt-4 space-y-3">
              {activeOrders.map((order) => (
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
                      cancelOrder(order.id);
                      showToast(`Order ${order.id} cancelled`, "info");
                    }}
                    className="cursor-pointer rounded border border-[#DB4444] px-4 py-1.5 text-xs font-medium text-[#DB4444] hover:bg-[#DB4444] hover:text-white"
                  >
                    Cancel Order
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
            Start Shopping
          </Link>
        )}
      </div>
    </AccountShell>
  );
}
