"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"] });

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-6 w-6 shrink-0",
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

/**
 * <AccountDrop onLogout={() => {...}} className="absolute right-0 top-full mt-2" />
 * Position it from the parent with `className`.
 */
export default function AccountDrop({
  items = defaultItems,
  onLogout,
  className = "",
}) {
  return (
    <div
      role="menu"
      className={`${poppins.className} h-[208px] w-[224px] overflow-hidden rounded pl-[21px] pt-[18px] text-[#FAFAFA] backdrop-blur-[75px] ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 0% 100%, rgba(125, 82, 135, 0.6) 0%, rgba(125, 82, 135, 0) 65%), linear-gradient(160deg, #4d4d4d 0%, #1c1c1c 65%, #000000 100%)",
      }}
    >
      <ul className="flex flex-col gap-[5px]">
        {items.map(({ id, label, href, Icon }, index) => (
          <li key={id} role="none">
            <Link
              href={href}
              role="menuitem"
              className={`flex h-8 items-center text-sm leading-[21px] transition-opacity hover:opacity-70 ${
                index === 0 ? "mb-1 ml-[3px] gap-5" : "gap-[15px]"
              }`}
            >
              <Icon />
              {label}
            </Link>
          </li>
        ))}

        <li role="none">
          <button
            type="button"
            role="menuitem"
            onClick={onLogout}
            className="flex h-8 items-center gap-[15px] text-sm leading-[21px] cursor-pointer transition-opacity hover:opacity-70"
          >
            <LogoutIcon />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
