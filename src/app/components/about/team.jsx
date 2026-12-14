"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-6 w-6",
};

const TwitterIcon = () => (
  <Image src="/images/Icon-Twitter.png" alt="Twitter" width={24} height={24} />
);

const InstagramIcon = () => (
  <Image
    src="/images/Icon-instagram.png"
    alt="Instagram"
    width={24}
    height={24}
  />
);

const LinkedinIcon = () => (
  <Image
    src="/images/Icon-Linkedin.png"
    alt="Linkedin"
    width={24}
    height={24}
  />
);

const baseMembers = [
  { name: "Tom Cruise", role: "Founder & Chairman", image: "/images/tom.png" },
  { name: "Emma Watson", role: "Managing Director", image: "/images/emma.png" },
  { name: "Will Smith", role: "Product Designer", image: "/images/will.png" },
];

// 5 pages of 3 (demo data) — replace with your real team
const defaultMembers = Array.from({ length: 15 }, (_, i) => ({
  ...baseMembers[i % baseMembers.length],
  id: i + 1,
}));

function SocialLink({ href = "#", label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="text-black transition-colors hover:text-[#DB4444]"
    >
      {children}
    </a>
  );
}

function MemberCard({ member }) {
  const { name, role, image, social = {} } = member;

  return (
    <div className="w-[370px] max-w-full">
      <div className="relative h-[430px] w-full overflow-hidden rounded bg-[#F5F5F5]">
        <div className="absolute bottom-0 left-0 h-[430px] w-full">
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </div>

      <h3
        className={`${inter.className} mt-8 text-[32px] font-medium leading-[30px] tracking-[0.03em]`}
      >
        {name}
      </h3>
      <p className="mt-2 text-base leading-6">{role}</p>

      <div className="mt-4 flex items-center gap-4">
        <SocialLink href={social.twitter} label={`${name} on Twitter`}>
          <TwitterIcon />
        </SocialLink>
        <SocialLink href={social.instagram} label={`${name} on Instagram`}>
          <InstagramIcon />
        </SocialLink>
        <SocialLink href={social.linkedin} label={`${name} on LinkedIn`}>
          <LinkedinIcon />
        </SocialLink>
      </div>
    </div>
  );
}

/**
 * <Team
 *   members={[{ id, name, role, image, social?: { twitter, instagram, linkedin } }]}
 *   perPage={3}
 *   initialPage={2}      // 0-based: the 3rd dot is active in the design
 * />
 */
export default function Team({
  members = defaultMembers,
  perPage = 3,
  initialPage = 2,
}) {
  const pages = Math.max(1, Math.ceil(members.length / perPage));
  const [page, setPage] = useState(Math.min(initialPage, pages - 1));

  const visible = members.slice(page * perPage, page * perPage + perPage);

  return (
    <section
      className={`${poppins.className} mt-[140px] mb-[140px] mx-auto w-full max-w-[1170px] bg-white text-black xl:px-0`}
    >
      <div className="grid grid-cols-[repeat(auto-fit,370px)] justify-center gap-[30px]">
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
            className={`h-3 w-3 rounded-full transition-colors ${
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
