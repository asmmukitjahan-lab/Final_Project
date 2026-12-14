import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["500"] });

const base =
  "inline-flex items-center justify-center rounded px-12 py-4 text-base font-medium leading-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  // Matches the design: red fill, white text
  primary: "bg-[#DB4444] text-[#FAFAFA] hover:bg-[#E07575]",
  // Outlined version for secondary actions
  outline:
    "border border-black/50 bg-transparent text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]",
};

export default function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  className = "",
  ...props
}) {
  const classes = `${poppins.className} ${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
