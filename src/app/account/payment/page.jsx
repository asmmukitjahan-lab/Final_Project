"use client";

import { useState } from "react";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

export default function PaymentOptionsPage() {
  const { payments, addPayment, removePayment } = useAuth();
  const { showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: "VISA",
    label: "",
    holder: "",
    expiry: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPayment(form);
    setForm({ type: "VISA", label: "", holder: "", expiry: "" });
    setShowForm(false);
    showToast("Payment method added!");
  };

  return (
    <AccountShell active="My Payment Options" breadcrumbLabel="Payment Options">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
            My Payment Options
          </h1>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="cursor-pointer rounded bg-[#DB4444] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
          >
            {showForm ? "Cancel" : "+ Add Payment Method"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 gap-4 rounded border border-black/15 bg-[#F5F5F5]/50 p-4 sm:grid-cols-2 sm:p-6"
          >
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15"
            >
              <option value="VISA">VISA</option>
              <option value="Mastercard">Mastercard</option>
              <option value="bKash">bKash</option>
              <option value="Nagad">Nagad</option>
            </select>
            <input
              type="text"
              placeholder="Card / Wallet Label (e.g. Visa ending 8899)"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15"
            />
            <input
              type="text"
              placeholder="Cardholder Name"
              value={form.holder}
              onChange={(e) => setForm({ ...form, holder: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15"
            />
            <input
              type="text"
              placeholder="Expiry (MM/YY)"
              value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15"
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="cursor-pointer rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Save Payment Method
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 space-y-4">
          {payments.map((pm) => (
            <div
              key={pm.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded border border-black/15 p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-black px-2 py-0.5 text-xs font-semibold text-white">
                    {pm.type}
                  </span>
                  <span className="font-medium">{pm.label}</span>
                </div>
                <p className="mt-1 text-xs text-black/60">
                  {pm.holder} • Exp: {pm.expiry}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  removePayment(pm.id);
                  showToast("Payment method removed", "info");
                }}
                className="cursor-pointer text-xs font-medium text-[#DB4444] hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </AccountShell>
  );
}
