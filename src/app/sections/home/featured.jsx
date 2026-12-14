import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import SectionHeading from "../../components/common/SectionHeading";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

/**
 * layout: "large" | "wide" | "small"
 *  - large: tall card on the left (570 x 600)
 *  - wide : top-right card (570 x 284)
 *  - small: bottom-right cards (270 x 284)
 */
const defaultItems = [
  {
    id: 1,
    layout: "large",
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: "/images/fetured1.png",
    href: "/products",
  },
  {
    id: 2,
    layout: "wide",
    title: "Women’s Collections",
    description: "Featured woman collections that give you another vibe.",
    image: "/images/fetured2.png",
    href: "/products",
  },
  {
    id: 3,
    layout: "small",
    title: "Speakers",
    description: "Amazon wireless speakers",
    image: "/images/fetured3.png",
    href: "/products",
  },
  {
    id: 4,
    layout: "small",
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: "/images/fetured4.png",
    href: "/products",
  },
];

const layouts = {
  large: {
    card: "min-h-[400px] bg-black lg:row-span-2",
    text: "p-8 gap-4",
  },
  wide: {
    card: "bg-[#0D0D0D] lg:col-span-2",
    text: "p-6 gap-4",
  },
  small: {
    card: "",
    text: "p-6 gap-2",
    style: {
      backgroundImage:
        "radial-gradient(circle at 50% 42%, #2e2e2e 0%, #161616 55%, #0d0d0d 100%)",
    },
  },
};

function FeaturedImage({ layout, src, alt }) {
  if (layout === "large") {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="570px"
        className="object-contain object-bottom"
      />
    );
  }

  if (layout === "wide") {
    return (
      <div className="absolute inset-y-0 right-0 hidden w-[275px] sm:block">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="275px"
          className="object-cover object-right"
        />
      </div>
    );
  }

  return (
    <div className="absolute left-1/2 top-[36px] h-[210px] w-[200px] -translate-x-1/2">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="200px"
        className="object-contain"
      />
    </div>
  );
}

function FeaturedCard({ item }) {
  const config = layouts[item.layout] ?? layouts.small;

  return (
    <article
      className={`relative min-h-[284px] overflow-hidden rounded text-[#FAFAFA] ${config.card}`}
      style={config.style}
    >
      <FeaturedImage layout={item.layout} src={item.image} alt={item.title} />

      <div
        className={`absolute bottom-0 left-0 z-10 flex flex-col items-start ${config.text}`}
      >
        <h3
          className={`${inter.className} text-2xl font-medium leading-6 tracking-[0.03em]`}
        >
          {item.title}
        </h3>
        <p className="max-w-[242px] text-sm leading-[21px]">
          {item.description}
        </p>
        <Link
          href={item.href}
          className="border-b border-[#FAFAFA]/50 text-base font-medium leading-6 transition-colors hover:border-[#FAFAFA]"
        >
          Shop Now
        </Link>
      </div>
    </article>
  );
}

/**
 * <Featured
 *   label="Featured"
 *   title="New Arrival"      // optional heading (empty in the design)
 *   items={[...]}            // { id, layout, title, description, image, href }
 * />
 */
export default function Featured({
  label = "Featured",
  title = "",
  items = defaultItems,
}) {
  return (
    <section
      className={`${poppins.className} mt-[168px] bg-white text-black`}
    >
      <div className="container">
        {/* Label */}
        <SectionHeading Heading={'Featured'}/>

        {/* Heading row (kept at 48px so spacing matches the design) */}
        <div className="mt-5 h-12">
          {title ? (
            <h2
              className={`${inter.className} text-4xl font-semibold leading-[48px] tracking-[0.04em]`}
            >
              {title}
            </h2>
          ) : null}
        </div>

        {/* Cards */}
        <div className="mt-[60px] grid grid-cols-1 gap-[30px] lg:grid-cols-[570px_270px_270px] lg:grid-rows-[284px_284px] lg:gap-x-[30px] lg:gap-y-8">
          {items.map((item) => (
            <FeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
