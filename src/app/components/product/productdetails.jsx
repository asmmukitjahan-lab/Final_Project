"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter, Poppins } from "next/font/google";
import { useCart } from "../cart/cartcontext";
import { useWishlist } from "../wishlist/wishlistcontext";
import { useAuth } from "../auth/authcontext";
import { useToast } from "../common/toastcontext";
import ProductCard, { Stars } from "../common/ProductCard";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const defaultProduct = {
  id: 1,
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
  category: { label: "Gaming", href: "/products" },
  reviewList: [],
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

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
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
      className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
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

export default function ProductDetails({
  product = defaultProduct,
  related = defaultRelated,
}) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user, reviews: userReviews, addReview } = useAuth();
  const { showToast } = useToast();

  const [mainImage, setMainImage] = useState(product.image);
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const [size, setSize] = useState(product.defaultSize ?? product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);

  const [showPostal, setShowPostal] = useState(false);
  const [postalCode, setPostalCode] = useState("");
  const [postalStatus, setPostalStatus] = useState("");
  const [showReturnInfo, setShowReturnInfo] = useState(false);

  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");

  const liked = isInWishlist(product.name);
  const thumbnails = product.thumbnails?.length
    ? product.thumbnails
    : [product.image];

  const productUserReviews = userReviews.filter(
    (r) => String(r.productId) === String(product.id)
  );
  const allReviews = [
    ...productUserReviews.map((r) => ({
      reviewerName: user
        ? `${user.firstName} ${user.lastName}`.trim() || user.username
        : "You",
      rating: r.rating,
      comment: r.comment,
      date: r.date,
    })),
    ...(product.reviewList ?? []),
  ];

  const handleAddToCart = () => {
    addToCart({ ...product, color, size }, quantity);
    showToast(`Added ${quantity} × ${product.name} to cart`);
  };

  const buyNow = () => {
    addToCart({ ...product, color, size }, quantity);
    router.push("/checkout");
  };

  const checkPostal = (e) => {
    e.preventDefault();
    if (!postalCode.trim()) {
      setPostalStatus("Please enter a valid postal code.");
      return;
    }
    setPostalStatus(
      `Express delivery available for ${postalCode.trim()} (2-3 business days).`
    );
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      showToast("Please write a review comment.", "error");
      return;
    }
    addReview({
      productId: product.id,
      productName: product.name,
      rating: newRating,
      comment: newComment.trim(),
    });
    setNewComment("");
    showToast("Thank you! Your review has been posted.");
  };

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px]`}
    >
      <div className="container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs leading-[21px] sm:gap-3 sm:text-sm"
        >
          <Link
            href="/"
            className="text-black/50 transition-colors hover:text-black"
          >
            Home
          </Link>
          <span className="text-black/50">/</span>
          <Link
            href={product.category?.href ?? "/products"}
            className="capitalize text-black/50 transition-colors hover:text-black"
          >
            {product.category?.label ?? "Products"}
          </Link>
          <span className="text-black/50">/</span>
          <span className="line-clamp-1 text-black">{product.name}</span>
        </nav>

        {/* Product layout */}
        <div className="mt-8 flex flex-col gap-8 sm:mt-12 lg:mt-20 lg:flex-row lg:gap-8 xl:gap-0">
          {/* Thumbnails */}
          <div className="order-2 flex gap-3 overflow-x-auto pb-1 lg:order-1 lg:w-[150px] lg:shrink-0 lg:flex-col lg:gap-4 lg:overflow-visible xl:w-[170px]">
            {thumbnails.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setMainImage(src)}
                aria-label={`Show image ${idx + 1}`}
                className={`relative h-20 w-24 shrink-0 cursor-pointer overflow-hidden rounded border bg-[#F5F5F5] transition-all sm:h-28 sm:w-32 lg:h-[138px] lg:w-full ${
                  mainImage === src
                    ? "border-[#DB4444]"
                    : "border-transparent hover:opacity-80"
                }`}
              >
                <Image
                  src={src}
                  alt={product.name}
                  fill
                  sizes="170px"
                  className="object-contain p-2 sm:p-3"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="order-1 relative h-[300px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[420px] lg:order-2 lg:h-[600px] lg:flex-1 xl:ml-[30px] xl:w-[500px] xl:flex-none">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-contain p-6"
            />
          </div>

          {/* Info */}
          <div className="order-3 w-full lg:w-[380px] lg:shrink-0 xl:ml-[70px] xl:w-[400px]">
            <h1
              className={`${inter.className} text-xl font-semibold leading-snug tracking-[0.03em] sm:text-2xl sm:leading-7`}
            >
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm leading-[21px] sm:mt-4">
              <Stars rating={product.rating} />
              <span className="text-black/50">
                ({allReviews.length || product.reviews} Reviews)
              </span>
              <span
                className="ml-1 h-4 w-px bg-black/50"
                aria-hidden="true"
              />
              <span
                className={
                  product.inStock ? "text-[#00AA44]" : "text-[#DB4444]"
                }
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <p
                className={`${inter.className} text-2xl font-medium leading-6 tracking-[0.03em]`}
              >
                ${Number(product.price).toFixed(2)}
              </p>
              {product.oldPrice ? (
                <span className="text-base text-black/40 line-through">
                  ${Number(product.oldPrice).toFixed(2)}
                </span>
              ) : null}
            </div>

            <p className="mt-5 text-sm leading-[22px] text-black/80 sm:mt-6">
              {product.description}
            </p>

            <hr className="mt-6 border-0 border-t border-black/30" />

            {/* Colours */}
            {product.colors?.length > 0 && (
              <div className="mt-5 flex items-center gap-6">
                <span
                  className={`${inter.className} text-lg leading-6 tracking-[0.03em] sm:text-xl`}
                >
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
                      className={`h-5 w-5 cursor-pointer rounded-full border border-black/20 transition-all ${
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
              <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-6">
                <span
                  className={`${inter.className} text-lg leading-6 tracking-[0.03em] sm:text-xl`}
                >
                  Size:
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={size === s}
                      className={`flex h-8 w-9 cursor-pointer items-center justify-center rounded border text-sm font-medium leading-[21px] transition-colors ${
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

            {/* Quantity + Buy Now + Add To Cart + Wishlist */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-11 w-[140px] shrink-0 sm:w-[155px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex w-10 cursor-pointer items-center justify-center rounded-l border border-black/50 transition-colors hover:bg-black hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <div
                  className={`${inter.className} flex flex-1 items-center justify-center border-y border-black/50 text-lg font-medium leading-7 sm:text-xl`}
                  aria-live="polite"
                >
                  {quantity}
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex w-10 cursor-pointer items-center justify-center rounded-r border border-[#DB4444] bg-[#DB4444] text-[#FAFAFA] transition-colors hover:bg-[#E07575]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                onClick={buyNow}
                className="flex h-11 min-w-[130px] flex-1 cursor-pointer items-center justify-center rounded bg-[#DB4444] px-5 text-sm font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] sm:text-base"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product);
                  showToast(
                    liked
                      ? `Removed ${product.name} from wishlist`
                      : `Added ${product.name} to wishlist`,
                    "info"
                  );
                }}
                aria-label="Add to wishlist"
                aria-pressed={liked}
                className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded border border-black/50 transition-colors hover:text-[#DB4444] ${
                  liked ? "text-[#DB4444]" : "text-black"
                }`}
              >
                <HeartIcon filled={liked} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-3 flex h-11 w-full cursor-pointer items-center justify-center rounded border border-black bg-black text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:text-base"
            >
              Add To Cart
            </button>

            {/* Delivery info */}
            <div className="mt-8 rounded border border-black/40">
              <div className="border-b border-black/40 p-4">
                <div className="flex items-center gap-4">
                  <TruckIcon />
                  <div>
                    <p className="text-base font-medium leading-6">
                      Free Delivery
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowPostal((v) => !v)}
                      className="mt-1 cursor-pointer text-left text-xs font-medium leading-[18px] underline hover:text-[#DB4444]"
                    >
                      {product.shippingInformation ||
                        "Enter your postal code for Delivery Availability"}
                    </button>
                  </div>
                </div>
                {showPostal && (
                  <form onSubmit={checkPostal} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="e.g. 1215"
                      className="h-9 flex-1 rounded border border-black/30 px-3 text-xs outline-none focus:border-black"
                    />
                    <button
                      type="submit"
                      className="rounded bg-black px-3 text-xs font-medium text-white hover:bg-[#DB4444]"
                    >
                      Check
                    </button>
                  </form>
                )}
                {postalStatus && (
                  <p className="mt-2 text-xs text-[#00AA44]">{postalStatus}</p>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center gap-4">
                  <ReturnIcon />
                  <div>
                    <p className="text-base font-medium leading-6">
                      Return Delivery
                    </p>
                    <p className="mt-1 text-xs font-medium leading-[18px]">
                      {product.returnPolicy ||
                        "Free 30 Days Delivery Returns."}{" "}
                      <button
                        type="button"
                        onClick={() => setShowReturnInfo((v) => !v)}
                        className="cursor-pointer underline hover:text-[#DB4444]"
                      >
                        Details
                      </button>
                    </p>
                  </div>
                </div>
                {showReturnInfo && (
                  <p className="mt-2 text-xs leading-5 text-black/70">
                    Unused items in original packaging can be returned within 30
                    days from delivery. Visit My Returns in your account to
                    start a return.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-16 border-t border-black/15 pt-12">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Customer Reviews ({allReviews.length})
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {allReviews.length === 0 ? (
                <p className="text-sm text-black/60">
                  No reviews yet. Be the first to review this product!
                </p>
              ) : (
                allReviews.map((rev, i) => (
                  <div
                    key={`${rev.reviewerName}-${i}`}
                    className="rounded border border-black/15 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{rev.reviewerName}</span>
                      <Stars rating={rev.rating} size={14} />
                    </div>
                    <p className="mt-2 text-sm text-black/75">{rev.comment}</p>
                    {rev.date && (
                      <p className="mt-1 text-xs text-black/40">
                        {String(rev.date).slice(0, 10)}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={submitReview}
              className="h-fit rounded border border-black/15 bg-[#F5F5F5]/60 p-5"
            >
              <h3 className="text-base font-semibold">Write a Review</h3>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm">Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    aria-label={`${star} stars`}
                    className={`cursor-pointer text-xl ${
                      star <= newRating ? "text-[#FFAD33]" : "text-black/25"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
                placeholder="Share your experience with this product..."
                className="mt-3 w-full rounded border border-black/20 bg-white p-3 text-sm outline-none focus:border-black"
              />
              <button
                type="submit"
                className="mt-3 rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#E07575]"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* Related items */}
        <div className="mt-16 flex items-center gap-4 lg:mt-[120px]">
          <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <h2 className="text-sm font-semibold leading-5 text-[#DB4444] sm:text-base">
            Related Item
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-[60px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
