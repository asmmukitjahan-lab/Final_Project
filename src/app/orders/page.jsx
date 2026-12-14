"use client";

import Image from "next/image";
import Link from "next/link";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

export default function OrdersPage() {
  const { orders, cancelOrder, requestReturnOrder } = useAuth();
  const { showToast } = useToast();

  return (
    <AccountShell active="All Orders" breadcrumbLabel="My Orders">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
          My Orders ({orders.length})
        </h1>

        {orders.length === 0 ? (
          <div className="mt-8 rounded border border-black/10 py-12 text-center">
            <p className="text-sm text-black/60 sm:text-base">
              You haven&apos;t placed any orders yet.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded border border-black/15 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-xs text-black/50">
                      Placed on {order.date} •{" "}
                      {order.payment === "cod" ? "Cash on Delivery" : "Bank"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded px-2.5 py-1 text-xs font-medium ${
                        order.status === "Cancelled"
                          ? "bg-red-100 text-[#DB4444]"
                          : order.status === "Returned"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-semibold">${order.total}</span>
                  </div>
                </div>

                <ul className="mt-3 space-y-2.5">
                  {order.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 text-sm"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 shrink-0 rounded bg-[#F5F5F5] object-contain"
                      />
                      <span className="min-w-0 flex-1 truncate">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        ${Number((item.price * item.quantity).toFixed(2))}
                      </span>
                    </li>
                  ))}
                </ul>

                {order.status === "Processing" && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-black/10 pt-3">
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
                    <button
                      type="button"
                      onClick={() => {
                        requestReturnOrder(order.id);
                        showToast(`Return requested for ${order.id}`, "info");
                      }}
                      className="cursor-pointer rounded border border-black/30 px-4 py-1.5 text-xs font-medium text-black hover:bg-black hover:text-white"
                    >
                      Request Return
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AccountShell>
  );
}
