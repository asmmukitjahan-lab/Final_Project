"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { useAuth } from "@/app/components/auth/authcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"] });

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5 shrink-0",
};

const UserIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="7" r="4.2" />
    <path d="M3.5 22v-2.2a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5V22" />
  </svg>
);

const OrderIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="3" width="18" height="18" rx="2.5" />
    <path d="M3 8h18" />
    <path d="M8.5 12a3.5 3.5 0 0 0 7 0" />
  </svg>
);

const CancelIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M15.5 8.5l-7 7M8.5 8.5l7 7" />
  </svg>
);

const ReviewIcon = () => (
  <svg {...iconProps}>
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
  </svg>
);

const LogoutIcon = () => (
  <svg {...iconProps}>
    <path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5" />
    <path d="M3 12h12" />
    <path d="M7 8l-4 4 4 4" />
  </svg>
);

const defaultItems = [
  { id: 1, label: "Manage My Account", href: "/account", Icon: UserIcon },
  { id: 2, label: "My Order", href: "/orders", Icon: OrderIcon },
  { id: 3, label: "My Cancellations", href: "/cancellations", Icon: CancelIcon },
  { id: 4, label: "My Reviews", href: "/reviews", Icon: ReviewIcon },
];

export default function AccountDrop({
  items = defaultItems,
  onLogout,
  onClose,
  className = "",
}) {
  const { user } = useAuth();

  return (
    <div
      role="menu"
      className={`${poppins.className} w-[230px] overflow-hidden rounded px-5 py-4 text-[#FAFAFA] shadow-xl backdrop-blur-[75px] ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 0% 100%, rgba(125, 82, 135, 0.6) 0%, rgba(125, 82, 135, 0) 65%), linear-gradient(160deg, #4d4d4d 0%, #1c1c1c 65%, #000000 100%)",
      }}
    >
      {user ? (
        <div className="mb-2 border-b border-white/15 pb-2">
          <p className="truncate text-xs font-medium text-white">
            {`${user.firstName || ""} ${user.lastName || ""}`.trim() ||
              user.username}
          </p>
          <p className="truncate text-[11px] text-white/60">{user.email}</p>
        </div>
      ) : null}

      <ul className="flex flex-col gap-1.5">
        {items.map(({ id, label, href, Icon }) => (
          <li key={id} role="none">
            <Link
              href={href}
              role="menuitem"
              onClick={onClose}
              className="flex h-8 items-center gap-3.5 text-sm leading-[21px] transition-opacity hover:opacity-75"
            >
              <Icon />
              <span>{label}</span>
            </Link>
          </li>
        ))}

        {user ? (
          <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onLogout?.();
                onClose?.();
              }}
              className="flex h-8 w-full cursor-pointer items-center gap-3.5 text-sm leading-[21px] transition-opacity hover:opacity-75"
            >
              <LogoutIcon />
              <span>Logout</span>
            </button>
          </li>
        ) : (
          <li role="none">
            <Link
              href="/login"
              role="menuitem"
              onClick={onClose}
              className="flex h-8 items-center gap-3.5 text-sm leading-[21px] text-[#00FF66] transition-opacity hover:opacity-80"
            >
              <LogoutIcon />
              <span>Log In</span>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
