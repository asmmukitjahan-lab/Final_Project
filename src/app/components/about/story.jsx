
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import Image from "next/image";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const defaultParagraphs = [
  "Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.",
  "Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.",
];

/**
 * <Story
 *   title="Our Story"
 *   paragraphs={["...", "..."]}
 *   image="/images/story.png"
 * />
 * Designed for a 1440px-wide page: the image runs to the right edge.
 */
export default function Story({
  title = "Our Story",
  paragraphs = defaultParagraphs,
  image = "/story.png",
  imageAlt = "Two women shopping with bags",
}) {
  return (
    <section
      className={`${poppins.className} mx-auto w-full max-w-[1440px] bg-white text-black`}
    >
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

      <div className="mt-[43px] flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-0">
        {/* Text */}
        <div className="lg:mr-[75px] lg:w-[525px] lg:shrink-0 lg:px-0">
          <h1
            className={`${inter.className} text-4xl font-semibold leading-[64px] tracking-[0.06em] lg:text-[54px]`}
          >
            {title}
          </h1>

          <div className="mt-10 space-y-6">
            {paragraphs.map((text) => (
              <p
                key={text}
                className="whitespace-pre-wrap text-base leading-[26px]"
              >
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative h-[400px] w-full overflow-hidden rounded sm:h-[609px] lg:w-[705px] lg:shrink-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 705px"
          />
        </div>
      </div>
    </section>
  );
}
