"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const TwitterIcon = () => (
  <Image src="/images/Icon-Twitter.png" alt="Twitter" width={24} height={24} />
);

const InstagramIcon = () => (
  <Image
    src="/images/icon-instagram.png"
    alt="Instagram"
    width={24}
    height={24}
  />
);

const LinkedinIcon = () => (
  <Image
    src="/images/Icon-Linkedin.png"
    alt="LinkedIn"
    width={24}
    height={24}
  />
);

const baseMembers = [
  { name: "Tom Cruise", role: "Founder & Chairman", image: "/images/tom.png" },
  { name: "Emma Watson", role: "Managing Director", image: "/images/emma.png" },
  { name: "Will Smith", role: "Product Designer", image: "/images/will.png" },
];

const defaultMembers = Array.from({ length: 9 }, (_, i) => ({
  ...baseMembers[i % baseMembers.length],
  id: i + 1,
}));

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="text-black transition-opacity hover:opacity-70"
    >
      {children}
    </a>
  );
}

function MemberCard({ member }) {
  const { name, role, image, social = {} } = member;

  return (
    <div className="w-full">
      <div className="relative h-[320px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[380px] lg:h-[430px]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain object-bottom"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <h3
        className={`${inter.className} mt-6 text-2xl font-medium leading-7 tracking-[0.03em] sm:mt-8 sm:text-[32px] sm:leading-[34px]`}
      >
        {name}
      </h3>
      <p className="mt-2 text-sm leading-6 sm:text-base">{role}</p>

      <div className="mt-4 flex items-center gap-4">
        <SocialLink
          href={social.twitter || "https://twitter.com"}
          label={`${name} on Twitter`}
        >
          <TwitterIcon />
        </SocialLink>
        <SocialLink
          href={social.instagram || "https://instagram.com"}
          label={`${name} on Instagram`}
        >
          <InstagramIcon />
        </SocialLink>
        <SocialLink
          href={social.linkedin || "https://linkedin.com"}
          label={`${name} on LinkedIn`}
        >
          <LinkedinIcon />
        </SocialLink>
      </div>
    </div>
  );
}

export default function Team({
  members = defaultMembers,
  perPage = 3,
  initialPage = 0,
}) {
  const pages = Math.max(1, Math.ceil(members.length / perPage));
  const [page, setPage] = useState(Math.min(initialPage, pages - 1));

  const visible = members.slice(page * perPage, page * perPage + perPage);

  return (
    <section
      className={`${poppins.className} mt-16 w-full bg-white text-black lg:mt-[120px]`}
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
        {visible.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {/* Pagination dots */}
      <div className="mt-10 flex items-center justify-center gap-3">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPage(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={page === i ? "true" : undefined}
            className={`h-3 w-3 cursor-pointer rounded-full transition-colors ${
              page === i
                ? "border-[3px] border-[#C4C4C4] bg-[#DB4444]"
                : "bg-[#B2B2B2] hover:bg-[#8F8F8F]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
