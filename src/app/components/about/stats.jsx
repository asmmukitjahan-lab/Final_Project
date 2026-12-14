"use client";

import { useState } from "react";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const iconProps = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-8 w-8",
};

const StoreIcon = () => (
  <svg {...iconProps}>
    <path d="M5 5h22l2 6.5a3.2 3.2 0 0 1-3 4 3.4 3.4 0 0 1-4.5-1.7 3.4 3.4 0 0 1-6 0A3.4 3.4 0 0 1 6 15.5a3.2 3.2 0 0 1-3-4L5 5z" />
    <path d="M6 17v10h20V17" />
    <path d="M12 27v-5a4 4 0 0 1 8 0v5" />
  </svg>
);

const DollarIcon = () => (
  <svg {...iconProps}>
    <circle cx="16" cy="16" r="12" />
    <path d="M20 12.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 2.5 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3" />
    <path d="M16 6.8v2.7M16 22.5v2.7" />
  </svg>
);

const BagIcon = () => (
  <svg {...iconProps}>
    <path d="M8 10h16v16a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10z" />
    <path d="M12 10V8a4 4 0 0 1 8 0v2" />
    <path d="M16 10v7" />
  </svg>
);

const MoneyBagIcon = () => (
  <svg {...iconProps}>
    <path d="M12 5h8l-2 4h-4l-2-4z" />
    <path d="M14 9C8 12 6 18 6 22c0 3 3.5 5 10 5s10-2 10-5c0-4-2-10-8-13" />
    <path d="M18 17.8c0-1-.9-1.7-2-1.7s-2 .7-2 1.7 .9 1.5 2 1.8 2 .8 2 1.8-.9 1.7-2 1.7-2-.7-2-1.7" />
    <path d="M16 14.6v1.5M16 23.4v-1.4" />
  </svg>
);

const defaultItems = [
  { id: 1, Icon: StoreIcon, value: "10.5k", label: "Sallers active our site" },
  { id: 2, Icon: DollarIcon, value: "33k", label: "Mopnthly Produduct Sale" },
  {
    id: 3,
    Icon: BagIcon,
    value: "45.5k",
    label: "Customer active in our site",
  },
  {
    id: 4,
    Icon: MoneyBagIcon,
    value: "25k",
    label: "Anual gross sale in our site",
  },
];

/**
 * <Stats
 *   items={[{ id, Icon, value, label }]}
 *   defaultActive={2}      // which card is red when nothing is hovered
 * />
 */
export default function Stats({ items = defaultItems, defaultActive = 0 }) {
  const [active, setActive] = useState();

  return (
    <section
      className={`${poppins.className} mt-[140px] mx-auto grid w-full max-w-[1170px] grid-cols-[repeat(auto-fit,270px)] justify-center gap-[30px] bg-white px-4 py-[10px] xl:px-0`}
    >
      {items.map(({ id, Icon, value, label }) => {
        const isActive = active === id;

        return (
          <div
            key={id}
            onMouseEnter={() => setActive(id)}
            onMouseLeave={() => setActive(defaultActive)}
            className={`flex h-[230px] w-[270px] flex-col items-center rounded border p-[30px] transition-colors duration-200 ${
              isActive
                ? "border-[#DB4444] bg-[#DB4444] text-[#FAFAFA] shadow-[0px_2px_30px_0px_rgba(0,0,0,0.25)]"
                : "border-black/30 bg-white text-black"
            }`}
          >
            {/* Icon: outer ring + inner circle */}
            <div
              className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                isActive ? "bg-white/40" : "bg-[#C1C1C1]"
              }`}
            >
              <div
                className={`flex h-[58px] w-[58px] items-center justify-center rounded-full transition-colors duration-200 ${
                  isActive ? "bg-white text-black" : "bg-black text-[#FAFAFA]"
                }`}
              >
                <Icon />
              </div>
            </div>

            <p
              className={`${inter.className} mt-6 text-[32px] font-bold leading-[30px] tracking-[0.04em]`}
            >
              {value}
            </p>
            <p className="mt-3 text-center text-base leading-6">{label}</p>
          </div>
        );
      })}
    </section>
  );
}
