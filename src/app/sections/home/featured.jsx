import Image from "next/image";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import SectionHeading from "../../components/common/SectionHeading";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const defaultItems = [
  {
    id: 1,
    layout: "large",
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: "/images/fetured1.png",
    href: "/category/electronics",
  },
  {
    id: 2,
    layout: "wide",
    title: "Women’s Collections",
    description: "Featured woman collections that give you another vibe.",
    image: "/images/fetured2.png",
    href: "/category/womens-fashion",
  },
  {
    id: 3,
    layout: "small",
    title: "Speakers",
    description: "Amazon wireless speakers",
    image: "/images/fetured3.png",
    href: "/category/mobile-accessories",
  },
  {
    id: 4,
    layout: "small",
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: "/images/fetured4.png",
    href: "/category/fragrances",
  },
];

const layouts = {
  large: {
    card: "min-h-[300px] sm:min-h-[400px] bg-black lg:row-span-2",
    text: "p-6 sm:p-8 gap-3 sm:gap-4",
  },
  wide: {
    card: "min-h-[240px] sm:min-h-[284px] bg-[#0D0D0D] sm:col-span-2 lg:col-span-2",
    text: "p-6 gap-3 sm:gap-4",
  },
  small: {
    card: "min-h-[240px] sm:min-h-[284px]",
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
        sizes="(max-width: 1024px) 100vw, 570px"
        className="object-contain object-bottom opacity-85 sm:opacity-100"
      />
    );
  }

  if (layout === "wide") {
    return (
      <div className="absolute inset-y-0 right-0 w-[180px] opacity-60 sm:w-[275px] sm:opacity-100">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 180px, 275px"
          className="object-cover object-right"
        />
      </div>
    );
  }

  return (
    <div className="absolute left-1/2 top-6 h-[180px] w-[180px] -translate-x-1/2 sm:top-[36px] sm:h-[210px] sm:w-[200px]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="200px"
        className="object-contain opacity-90 sm:opacity-100"
      />
    </div>
  );
}

function FeaturedCard({ item }) {
  const config = layouts[item.layout] ?? layouts.small;

  return (
    <article
      className={`relative overflow-hidden rounded text-[#FAFAFA] ${config.card}`}
      style={config.style}
    >
      <FeaturedImage layout={item.layout} src={item.image} alt={item.title} />

      <div
        className={`absolute bottom-0 left-0 z-10 flex flex-col items-start bg-gradient-to-t from-black/75 via-black/30 to-transparent lg:bg-none ${config.text}`}
      >
        <h3
          className={`${inter.className} text-xl font-medium leading-6 tracking-[0.03em] sm:text-2xl`}
        >
          {item.title}
        </h3>
        <p className="max-w-[242px] text-xs leading-5 sm:text-sm sm:leading-[21px]">
          {item.description}
        </p>
        <Link
          href={item.href}
          className="border-b border-[#FAFAFA]/50 text-sm font-medium leading-6 transition-colors hover:border-[#FAFAFA] sm:text-base"
        >
          Shop Now
        </Link>
      </div>
    </article>
  );
}

export default function Featured({
  label = "Featured",
  title = "New Arrival",
  items = defaultItems,
}) {
  return (
    <section
      className={`${poppins.className} mt-12 bg-white text-black lg:mt-20`}
    >
      <div className="container">
        <SectionHeading Heading={label} />

        {title ? (
          <div className="mt-4">
            <h2
              className={`${inter.className} text-2xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
            >
              {title}
            </h2>
          </div>
        ) : null}

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-[60px] sm:grid-cols-2 sm:gap-[30px] lg:grid-cols-[1fr_270px_270px] lg:grid-rows-[284px_284px] lg:gap-x-[30px] lg:gap-y-8 xl:grid-cols-[570px_270px_270px]">
          {items.map((item) => (
            <FeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
