import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const SectionHeading = ({ className, Heading, subheading }) => {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-secondary3" />
        <span className={`text-base font-semibold leading-5 text-[#DB4444] ${className}`}>
          {Heading}
        </span>
      </div>
      {/* <h2
        className={`${inter.className} text-4xl mt-6 font-semibold leading-[48px] tracking-[0.04em]`}
      >
        {subheading}
      </h2> */}
    </div>
  );
};

export default SectionHeading;
