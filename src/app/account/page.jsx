"use client";

import { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import Button from "../components/common/commonbutton";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const sidebar = [
  {
    heading: "Manage My Account",
    links: [
      { label: "My Profile", href: "/account" },
      { label: "Address Book", href: "/account/address" },
      { label: "My Payment Options", href: "/account/payment" },
    ],
  },
  {
    heading: "My Orders",
    links: [
      { label: "My Returns", href: "/account/returns" },
      { label: "My Cancellations", href: "/account/cancellations" },
    ],
  },
];

const inputClass =
  "mt-2 h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base leading-6 text-black/50 outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#DB4444]";

const emptyPasswords = { current: "", next: "", confirm: "" };

/**
 * <Account
 *   user={{ firstName, lastName, email, address }}
 *   active="My Profile"
 *   onSave={({ profile, passwords }) => {...}}
 * />
 */
export default function Account({
  user = {
    firstName: "",
    lastName: "",
    email: "",
    address: "",
  },
  active = "My Profile",
  onSave,
}) {
  const [profile, setProfile] = useState(user);
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [error, setError] = useState("");

  const handleProfile = (e) =>
    setProfile((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePasswords = (e) =>
    setPasswords((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleCancel = () => {
    setProfile(user);
    setPasswords(emptyPasswords);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwords.next && passwords.next !== passwords.confirm) {
      setError("New password and confirmation do not match.");
      return;
    }
    setError("");
    onSave?.({ profile, passwords });
  };

  const linkClass = (label) =>
    `text-base leading-6 transition-colors hover:text-[#DB4444] ${
      label === active ? "text-[#DB4444]" : "text-black/50"
    }`;

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();

  return (
    <section
      className={`${poppins.className} mt-20 mb-[140px] mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-[61px] text-black xl:px-0`}
    >
      <div className="container">
        {/* Breadcrumb + welcome */}
        <div className="flex items-center justify-between text-sm leading-[21px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            <Link
              href="/"
              className="text-black/50 transition-colors hover:text-black"
            >
              Home
            </Link>
            <span className="text-black/50">/</span>
            <span className="text-black">My Account</span>
          </nav>
          <p>
            Welcome!
            {fullName && <span className="text-[#DB4444]"> {fullName}</span>}
          </p>
        </div>

        <div className="mt-20 flex flex-col gap-10 lg:flex-row lg:gap-0">
          {/* Sidebar */}
          <aside className="w-full shrink-0 lg:w-[299px]">
            {sidebar.map((group, i) => (
              <div key={group.heading} className={i > 0 ? "mt-6" : ""}>
                <h2 className="text-base font-medium leading-6">
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-2 pl-8">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass(link.label)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h2 className="mt-4 text-base font-medium leading-6">
              <Link
                href="/wishlist"
                className="transition-colors hover:text-[#DB4444]"
              >
                My WishList
              </Link>
            </h2>
          </aside>

          {/* Edit profile card */}
          <form
            onSubmit={handleSubmit}
            className="w-full rounded bg-white px-6 pb-10 pt-10 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.05)] sm:px-20 lg:w-[870px]"
          >
            <h1 className="text-base font-medium leading-6 text-[#DB4444]">
              Edit Your Profile
            </h1>

            <div className="mt-6 grid grid-cols-1 gap-x-[50px] gap-y-[22px] sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-base leading-6"
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  placeholder="FirstName"
                  type="text"
                  value={profile.firstName}
                  onChange={handleProfile}
                  autoComplete="given-name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-base leading-6">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  placeholder="LastName"
                  type="text"
                  value={profile.lastName}
                  onChange={handleProfile}
                  autoComplete="family-name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-base leading-6">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  placeholder="Email"
                  type="email"
                  value={profile.email}
                  onChange={handleProfile}
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-base leading-6">
                  Address
                </label>
                <input
                  id="address"
                  name="address"
                  placeholder="Address"
                  type="text"
                  value={profile.address}
                  onChange={handleProfile}
                  autoComplete="street-address"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password changes */}
            <div className="mt-[22px]">
              <label htmlFor="current" className="block text-base leading-6">
                Password Changes
              </label>
              <div className="space-y-4">
                <input
                  id="current"
                  name="current"
                  type="password"
                  value={passwords.current}
                  onChange={handlePasswords}
                  placeholder="Current Passwod"
                  autoComplete="current-password"
                  aria-label="Current Password"
                  className={inputClass}
                />
                <input
                  name="next"
                  type="password"
                  value={passwords.next}
                  onChange={handlePasswords}
                  placeholder="New Passwod"
                  autoComplete="new-password"
                  aria-label="New Password"
                  className="h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base leading-6 text-black/50 outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#DB4444]"
                />
                <input
                  name="confirm"
                  type="password"
                  value={passwords.confirm}
                  onChange={handlePasswords}
                  placeholder="Confirm New Passwod"
                  autoComplete="new-password"
                  aria-label="Confirm New Password"
                  className="h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base leading-6 text-black/50 outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#DB4444]"
                />
              </div>
              {error && (
                <p
                  role="alert"
                  className="mt-2 text-sm leading-[21px] text-[#DB4444]"
                >
                  {error}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-center justify-end gap-8">
              <button
                type="button"
                onClick={handleCancel}
                className=" text-base font-medium leading-6 transition-colors hover:text-[#DB4444]"
              >
                Cancel
              </button>
              <Button type="submit" className="cursor-pointer">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
