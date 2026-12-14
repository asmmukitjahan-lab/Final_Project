import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import Image from "next/image";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const defaultParagraphs = [
  "Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh. Supported by a wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 million customers across the region.",
  "Exclusive has more than 1 Million products to offer, growing at a very fast pace. Exclusive offers a diverse assortment in categories ranging from consumer electronics to fashion.",
];

export default function Story({
  title = "Our Story",
  paragraphs = defaultParagraphs,
  image = "/story.png",
  imageAlt = "Two women shopping with bags",
}) {
  return (
    <section className={`${poppins.className} w-full bg-white text-black`}>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 text-sm leading-[21px]"
      >
        <Link
          href="/"
          className="text-black/50 transition-colors hover:text-black"
        >
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">About</span>
      </nav>

      <div className="mt-8 flex flex-col gap-8 sm:mt-[43px] lg:flex-row lg:items-center lg:gap-12">
        {/* Text */}
        <div className="w-full lg:w-1/2">
          <h1
            className={`${inter.className} text-3xl font-semibold leading-tight tracking-[0.06em] sm:text-4xl lg:text-[54px] lg:leading-[64px]`}
          >
            {title}
          </h1>

          <div className="mt-6 space-y-5 sm:mt-10 sm:space-y-6">
            {paragraphs.map((text) => (
              <p
                key={text}
                className="whitespace-pre-wrap text-sm leading-6 sm:text-base sm:leading-[26px]"
              >
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative h-[280px] w-full overflow-hidden rounded sm:h-[420px] lg:h-[520px] lg:w-1/2">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </div>
      </div>
    </section>
  );
}
