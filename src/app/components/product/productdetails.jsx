"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter, Poppins } from "next/font/google";
import { useCart } from "../cart/cartcontext";
import { useWishlist } from "../wishlist/wishlistcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const defaultProduct = {
  name: "Havic HV G-92 Gamepad",
  price: 192,
  rating: 4,
  reviews: 150,
  inStock: true,
  description:
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.",
  image: "/images/havic-main.png",
  thumbnails: [
    "/images/havic-1.png",
    "/images/havic-2.png",
    "/images/havic-3.png",
    "/images/havic-4.png",
  ],
  colors: [
    { name: "Blue", value: "#A0BCE0" },
    { name: "Red", value: "#E07575" },
  ],
  sizes: ["XS", "S", "M", "L", "XL"],
  defaultSize: "M",
  category: { label: "Gaming", href: "/shop" },
};

const defaultRelated = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/gamepad.png",
    discount: 40,
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/images/keyboard.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/images/monitor.png",
    discount: 30,
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "RGB liquid CPU Cooler",
    image: "/images/cooler.png",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
];

/* ---------- icons ---------- */

function StarIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.27l-6.18 3.24L7 13.63l-5-4.87 6.91-1L12 1.5z" />
    </svg>
  );
}

function Stars({ rating }) {
  return (
    <div className="flex gap-[2px]" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block h-[18px] w-[18px]">
            <StarIcon className="absolute inset-0 h-full w-full text-[#BFBFBF]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon className="h-[18px] w-[18px] max-w-none text-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function HeartIcon({ filled, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-10 w-10 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 9h12v13H10z" />
      <path d="M22 13h4.5l3 4v5H22" />
      <path d="M3 12h5M5 16h3M3 20h5" />
      <circle cx="14.5" cy="23.5" r="2.5" fill="white" />
      <circle cx="25.5" cy="23.5" r="2.5" fill="white" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-10 w-10 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M23 4v6h-6" />
      <path d="M1 20v-6h6" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" />
      <path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

/* ---------- related card ---------- */

function RelatedCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.name);

  return (
    <div className="w-[270px] shrink-0">
      <div className="group relative h-[250px] w-[270px] overflow-hidden rounded bg-[#F5F5F5]">
        {product.discount ? (
          <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-[#FAFAFA]">
            -{product.discount}%
          </span>
        ) : null}

        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label="Add to wishlist"
            aria-pressed={liked}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
          >
            <HeartIcon filled={liked} className={`h-5 w-5 ${liked ? "text-[#DB4444]" : ""}`} />
          </button>
          <button
            type="button"
            aria-label="Quick view"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
          >
            <EyeIcon />
          </button>
        </div>

        <Link href={`/product/${product.id}`} className="flex h-full w-full items-center justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={190}
            height={180}
            className="h-[180px] w-[190px] object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 h-[41px] w-full translate-y-full bg-black text-base font-medium text-white transition-transform duration-200 group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        <Link
          href={`/product/${product.id}`}
          className="transition-colors hover:text-[#DB4444]"
        >
          {product.name}
        </Link>
      </h3>
      <div className="mt-2 flex gap-3 text-base font-medium leading-6">
        <span className="text-[#DB4444]">${product.price}</span>
        {product.oldPrice ? (
          <span className="text-black/50 line-through">${product.oldPrice}</span>
        ) : null}
      </div>
      <div className="mt-2 flex items-center gap-2.5">
        <Stars rating={product.rating} />
        <span className="text-sm font-semibold leading-[21px] text-black/50">
          ({product.reviews})
        </span>
      </div>
    </div>
  );
}

/* ---------- page section ---------- */

/**
 * <ProductDetails
 *   product={{ name, price, rating, reviews, inStock, description, image,
 *              thumbnails: [], colors: [{ name, value }], sizes: [], defaultSize }}
 *   related={[{ id, name, image, price, oldPrice?, discount?, rating, reviews }]}
 * />
 */
export default function ProductDetails({
  product = defaultProduct,
  related = defaultRelated,
}) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [mainImage, setMainImage] = useState(product.image);
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const [size, setSize] = useState(product.defaultSize ?? product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);

  const liked = isInWishlist(product.name);

  const buyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  return (
    <section
      className={`${poppins.className} mx-auto w-full max-w-[1170px] bg-white px-4 pb-20 pt-12 text-black xl:px-0`}
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-3 text-sm leading-[21px]"
      >
        <Link href="/account" className="text-black/50 transition-colors hover:text-black">
          Account
        </Link>
        <span className="text-black/50">/</span>
        <Link
          href={product.category?.href ?? "/shop"}
          className="text-black/50 transition-colors hover:text-black"
        >
          {product.category?.label ?? "Gaming"}
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      {/* Product */}
      <div className="mt-20 flex flex-col gap-10 lg:flex-row lg:gap-0">
        {/* Thumbnails */}
        <div className="flex gap-4 overflow-x-auto lg:w-[170px] lg:shrink-0 lg:flex-col lg:overflow-visible">
          {(product.thumbnails?.length ? product.thumbnails : [product.image]).map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setMainImage(src)}
              aria-label="Show this image"
              className="relative h-[138px] w-[170px] shrink-0 overflow-hidden rounded bg-[#F5F5F5] transition-opacity hover:opacity-80"
            >
              <Image
                src={src}
                alt={product.name}
                fill
                sizes="170px"
                className="object-contain p-3"
              />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="relative h-[400px] w-full overflow-hidden rounded bg-[#F5F5F5] lg:ml-[30px] lg:h-[600px] lg:w-[500px] lg:shrink-0">
          <Image
            src={mainImage}
            alt={product.name}
            fill
            priority
            sizes="500px"
            className="object-contain p-6"
          />
        </div>

        {/* Info */}
        <div className="w-full lg:ml-[70px] lg:w-[400px] lg:shrink-0">
          <h1
            className={`${inter.className} text-2xl font-semibold leading-6 tracking-[0.03em]`}
          >
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-2.5 text-sm leading-[21px]">
            <Stars rating={product.rating} />
            <span className="text-black/50">({product.reviews} Reviews)</span>
            <span className="ml-1.5 h-4 w-px bg-black/50" aria-hidden="true" />
            <span className={product.inStock ? "ml-1.5 text-[#00FF66]" : "ml-1.5 text-[#DB4444]"}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <p
            className={`${inter.className} mt-4 text-2xl leading-6 tracking-[0.03em]`}
          >
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-6 text-sm leading-[21px]">{product.description}</p>

          <hr className="mt-6 border-0 border-t border-black/50" />

          {/* Colours */}
          {product.colors?.length > 0 && (
          <div className="mt-5 flex items-center gap-6">
            <span className={`${inter.className} text-xl leading-6 tracking-[0.03em]`}>
              Colours:
            </span>
            <div className="flex items-center gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  className={`h-5 w-5 rounded-full transition-all ${
                    color === c.name
                      ? "outline outline-2 outline-offset-2 outline-black"
                      : ""
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>
          )}

          {/* Size */}
          {product.sizes?.length > 0 && (
          <div className="mt-[22px] flex items-center gap-6">
            <span className={`${inter.className} text-xl leading-6 tracking-[0.03em]`}>
              Size:
            </span>
            <div className="flex items-center gap-4">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`flex h-8 w-8 items-center justify-center rounded border text-sm font-medium leading-[21px] transition-colors ${
                    size === s
                      ? "border-[#DB4444] bg-[#DB4444] text-[#FAFAFA]"
                      : "border-black/50 bg-transparent text-black hover:border-[#DB4444]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          )}

          {/* Quantity + buy */}
          <div className="mt-6 flex items-center">
            <div className="flex h-11 w-[159px] shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex w-10 items-center justify-center rounded-l border border-black/50 transition-colors hover:bg-black hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <div
                className={`${inter.className} flex flex-1 items-center justify-center border-y border-black/50 text-xl font-medium leading-7`}
                aria-live="polite"
              >
                {quantity}
              </div>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex w-10 items-center justify-center rounded-r border border-[#DB4444] bg-[#DB4444] text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={buyNow}
              className="ml-4 flex h-11 w-[165px] shrink-0 items-center justify-center rounded bg-[#DB4444] text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
              aria-pressed={liked}
              className={`ml-5 flex h-10 w-10 shrink-0 items-center justify-center rounded border border-black/50 transition-colors hover:text-[#DB4444] ${
                liked ? "text-[#DB4444]" : "text-black"
              }`}
            >
              <HeartIcon filled={liked} />
            </button>
          </div>

          {/* Delivery info */}
          <div className="mt-10 rounded border border-black/50">
            <div className="flex h-[90px] items-center gap-4 border-b border-black/50 px-4">
              <TruckIcon />
              <div>
                <p className="text-base font-medium leading-6">Free Delivery</p>
                <p className="mt-2 text-xs font-medium leading-[18px] underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="flex h-[89px] items-center gap-4 px-4">
              <ReturnIcon />
              <div>
                <p className="text-base font-medium leading-6">Return Delivery</p>
                <p className="mt-2 text-xs font-medium leading-[18px]">
                  Free 30 Days Delivery Returns.{" "}
                  <Link href="#" className="underline">
                    Details
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related items */}
      <div className="mt-[140px] flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <h2 className="text-base font-semibold leading-5 text-[#DB4444]">
          Related Item
        </h2>
      </div>

      <div className="mt-[60px] grid grid-cols-[repeat(auto-fill,270px)] justify-center gap-x-[30px] gap-y-[60px] lg:justify-start">
        {related.map((item) => (
          <RelatedCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}