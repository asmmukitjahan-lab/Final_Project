"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const pad = (n) => String(n).padStart(2, "0");

// 5 days, 23 hours, 59 minutes, 35 seconds
const DEFAULT_SECONDS = 5 * 86400 + 23 * 3600 + 59 * 60 + 35;

/**
 * Reusable promo banner.
 * <Music
 *   label="Categories"
 *   title={"Enhance Your\nMusic Experience"}   // "\n" = line break
 *   image="/images/speaker.png"
 *   ctaText="Buy Now!"
 *   ctaHref="/products"
 *   secondsLeft={...}                          // countdown start, in seconds
 * />
 */
export default function Music({
  label = "Categories",
  title = "Enhance Your\nMusic Experience",
  image = "/images/Music.png",
  imageAlt = "JBL Boombox speaker",
  ctaText = "Buy Now!",
  ctaHref = "/products",
  secondsLeft: initialSeconds = DEFAULT_SECONDS,
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(
      () => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)),
      1000
    );
    return () => clearInterval(id);
  }, []);

  // Order matches the design: Hours, Days, Minutes, Seconds
  const time = [
    { label: "Hours", value: Math.floor((secondsLeft % 86400) / 3600) },
    { label: "Days", value: Math.floor(secondsLeft / 86400) },
    { label: "Minutes", value: Math.floor((secondsLeft % 3600) / 60) },
    { label: "Seconds", value: secondsLeft % 60 },
  ];

  return (
    <section
      className={`${poppins.className} relative mx-auto flex h-[500px] mt-[140px] w-full max-w-[1170px] items-center overflow-hidden bg-black px-14 text-white`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 72% 50%, #4a4a4a 0%, #1f1f1f 32%, #000000 66%)",
      }}
    >
      <div className="container">
      <div className="relative z-10">
        <p className="text-base font-semibold leading-6 text-button1">
          {label}
        </p>

        <h2
          className={`${inter.className} mt-8 whitespace-pre-line text-5xl font-semibold leading-[60px] tracking-[0.04em] text-[#FAFAFA]`}
        >
          {title}
        </h2>

        <div className="mt-6 flex gap-6" aria-label="Time left">
          {time.map((t) => (
            <div
              key={t.label}
              className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black"
            >
              <span className="text-base font-semibold leading-6">
                {pad(t.value)}
              </span>
              <span className="text-[11px] font-normal leading-[14px]">
                {t.label}
              </span>
            </div>
          ))}
        </div>

        <Link
          href={ctaHref}
          className="mt-12 inline-flex items-center justify-center rounded bg-[#00FF66] px-12 py-4 text-base font-medium leading-6 text-[#FAFAFA] transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
        >
          {ctaText}
        </Link>
      </div>

      <Image
        src={image}
        alt={imageAlt}
        width={568}
        height={330}
        priority
        className="pointer-events-none absolute right-[52px] top-1/2 hidden h-[330px] w-[568px] -translate-y-1/2 object-contain lg:block"
      />
      </div>
    </section>
  );
}
