"use client";

import { useState } from "react";
import AccountShell from "@/app/components/account/AccountShell";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

const initialAddr = {
  label: "Home",
  firstName: "",
  lastName: "",
  street: "",
  town: "",
  phone: "",
  isDefault: false,
};

export default function AddressBookPage() {
  const { addresses, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState(initialAddr);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addAddress(form);
    setForm(initialAddr);
    setShowForm(false);
    showToast("Address added to your Address Book!");
  };

  return (
    <AccountShell active="Address Book" breadcrumbLabel="Address Book">
      <div className="rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-lg font-medium text-[#DB4444] sm:text-xl">
            Address Book
          </h1>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="cursor-pointer rounded bg-[#DB4444] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
          >
            {showForm ? "Cancel" : "+ Add New Address"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 gap-4 rounded border border-black/15 bg-[#F5F5F5]/50 p-4 sm:grid-cols-2 sm:p-6"
          >
            <input
              type="text"
              placeholder="Label (e.g. Home, Office)"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444]"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444]"
            />
            <input
              type="text"
              placeholder="First Name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444]"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444]"
            />
            <input
              type="text"
              placeholder="Street Address"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444] sm:col-span-2"
            />
            <input
              type="text"
              placeholder="Town / City"
              value={form.town}
              onChange={(e) => setForm({ ...form, town: e.target.value })}
              required
              className="h-11 rounded bg-white px-3 text-sm outline-none ring-1 ring-black/15 focus:ring-[#DB4444]"
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) =>
                  setForm({ ...form, isDefault: e.target.checked })
                }
              />
              Set as default address
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="cursor-pointer rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Save Address
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`rounded border p-5 ${
                addr.isDefault ? "border-[#DB4444]" : "border-black/15"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{addr.label}</span>
                {addr.isDefault && (
                  <span className="rounded bg-[#DB4444]/10 px-2.5 py-0.5 text-xs font-medium text-[#DB4444]">
                    Default
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-black/80">
                {addr.firstName} {addr.lastName}
              </p>
              <p className="mt-1 text-sm text-black/60">{addr.street}</p>
              <p className="text-sm text-black/60">{addr.town}</p>
              <p className="mt-1 text-sm text-black/60">{addr.phone}</p>

              <div className="mt-4 flex gap-4 text-xs font-medium">
                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => {
                      setDefaultAddress(addr.id);
                      showToast("Default address updated");
                    }}
                    className="cursor-pointer text-[#DB4444] hover:underline"
                  >
                    Set Default
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    removeAddress(addr.id);
                    showToast("Address removed", "info");
                  }}
                  className="cursor-pointer text-black/60 hover:text-black hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AccountShell>
  );
}
