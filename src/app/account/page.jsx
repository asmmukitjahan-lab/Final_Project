"use client";

import { useEffect, useState } from "react";
import AccountShell from "@/app/components/account/AccountShell";
import Button from "@/app/components/common/commonbutton";
import { useAuth } from "@/app/components/auth/authcontext";
import { useToast } from "@/app/components/common/toastcontext";

const inputClass =
  "mt-2 h-12 sm:h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-sm sm:text-base leading-6 text-black outline-none placeholder:text-black/40 focus:ring-1 focus:ring-[#DB4444]";

const emptyPasswords = { current: "", next: "", confirm: "" };

export default function AccountPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
  });
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProfile({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        address: user.address || "",
      });
    }
  }, [user]);

  const handleProfile = (e) =>
    setProfile((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePasswords = (e) =>
    setPasswords((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleCancel = () => {
    setProfile({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      address: user?.address || "",
    });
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
    updateProfile(profile);
    setPasswords(emptyPasswords);
    showToast("Profile updated successfully!");
  };

  return (
    <AccountShell active="My Profile" breadcrumbLabel="My Account">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded bg-white p-5 shadow-[0px_1px_13px_0px_rgba(0,0,0,0.06)] sm:p-10 lg:px-16"
      >
        <h1 className="text-lg font-medium leading-6 text-[#DB4444] sm:text-xl">
          Edit Your Profile
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:gap-x-[50px]">
          <div>
            <label htmlFor="firstName" className="block text-sm leading-6 sm:text-base">
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              placeholder="Md"
              type="text"
              value={profile.firstName}
              onChange={handleProfile}
              autoComplete="given-name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm leading-6 sm:text-base">
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              placeholder="Rimel"
              type="text"
              value={profile.lastName}
              onChange={handleProfile}
              autoComplete="family-name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm leading-6 sm:text-base">
              Email
            </label>
            <input
              id="email"
              name="email"
              placeholder="rimel1111@gmail.com"
              type="email"
              value={profile.email}
              onChange={handleProfile}
              autoComplete="email"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm leading-6 sm:text-base">
              Address
            </label>
            <input
              id="address"
              name="address"
              placeholder="Kingston, 5236, United State"
              type="text"
              value={profile.address}
              onChange={handleProfile}
              autoComplete="street-address"
              className={inputClass}
            />
          </div>
        </div>

        {/* Password changes */}
        <div className="mt-6">
          <label htmlFor="current" className="block text-sm leading-6 sm:text-base">
            Password Changes
          </label>
          <div className="space-y-4">
            <input
              id="current"
              name="current"
              type="password"
              value={passwords.current}
              onChange={handlePasswords}
              placeholder="Current Password"
              autoComplete="current-password"
              aria-label="Current Password"
              className={inputClass}
            />
            <input
              name="next"
              type="password"
              value={passwords.next}
              onChange={handlePasswords}
              placeholder="New Password"
              autoComplete="new-password"
              aria-label="New Password"
              className={inputClass}
            />
            <input
              name="confirm"
              type="password"
              value={passwords.confirm}
              onChange={handlePasswords}
              placeholder="Confirm New Password"
              autoComplete="new-password"
              aria-label="Confirm New Password"
              className={inputClass}
            />
          </div>
          {error && (
            <p role="alert" className="mt-2 text-sm leading-[21px] text-[#DB4444]">
              {error}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-4 sm:gap-8">
          <button
            type="button"
            onClick={handleCancel}
            className="cursor-pointer text-sm font-medium leading-6 transition-colors hover:text-[#DB4444] sm:text-base"
          >
            Cancel
          </button>
          <Button
            type="submit"
            className="!px-8 !py-3 text-sm sm:!px-12 sm:!py-4 sm:text-base cursor-pointer"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </AccountShell>
  );
}
