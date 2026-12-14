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

export default function Music({
  label = "Categories",
  title = "Enhance Your\nMusic Experience",
  image = "/images/Music.png",
  imageAlt = "JBL Boombox speaker",
  ctaText = "Buy Now!",
  ctaHref = "/category/mobile-accessories",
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

  const time = [
    { label: "Hours", value: Math.floor((secondsLeft % 86400) / 3600) },
    { label: "Days", value: Math.floor(secondsLeft / 86400) },
    { label: "Minutes", value: Math.floor((secondsLeft % 3600) / 60) },
    { label: "Seconds", value: secondsLeft % 60 },
  ];

  return (
    <section className={`${poppins.className} mt-10 lg:mt-16`}>
      <div className="container">
        <div
          className="relative flex flex-col items-center gap-8 overflow-hidden rounded bg-black px-6 py-10 text-white sm:px-10 sm:py-12 lg:h-[500px] lg:flex-row lg:px-14"
          style={{
            backgroundImage:
              "radial-gradient(circle at 72% 50%, #4a4a4a 0%, #1f1f1f 32%, #000000 66%)",
          }}
        >
          <div className="relative z-10 w-full text-center lg:w-1/2 lg:text-left">
            <p className="text-sm font-semibold leading-6 text-button1 sm:text-base">
              {label}
            </p>

            <h2
              className={`${inter.className} mt-4 whitespace-pre-line text-3xl font-semibold leading-tight tracking-[0.04em] text-[#FAFAFA] sm:mt-6 sm:text-4xl sm:leading-[48px] lg:mt-8 lg:text-5xl lg:leading-[60px]`}
            >
              {title}
            </h2>

            <div
              className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-5 lg:justify-start lg:gap-6"
              aria-label="Time left"
            >
              {time.map((t) => (
                <div
                  key={t.label}
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white text-black sm:h-[62px] sm:w-[62px]"
                >
                  <span className="text-sm font-semibold leading-5 sm:text-base sm:leading-6">
                    {pad(t.value)}
                  </span>
                  <span className="text-[10px] font-normal leading-[14px] sm:text-[11px]">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href={ctaHref}
              className="mt-8 inline-flex items-center justify-center rounded bg-[#00FF66] px-8 py-3.5 text-sm font-medium leading-6 text-black transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] sm:mt-10 sm:px-12 sm:py-4 sm:text-base"
            >
              {ctaText}
            </Link>
          </div>

          <div className="relative z-10 flex w-full items-center justify-center lg:w-1/2">
            <Image
              src={image}
              alt={imageAlt}
              width={568}
              height={330}
              priority
              className="h-auto max-h-[220px] w-full max-w-[380px] object-contain sm:max-h-[280px] lg:max-h-[330px] lg:max-w-[568px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
