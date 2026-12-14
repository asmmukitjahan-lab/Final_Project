"use client";

import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";
import { useWishlist } from "@/app/components/wishlist/wishlistcontext";
import { useToast } from "@/app/components/common/toastcontext";
import ProductCard from "@/app/components/common/ProductCard";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const defaultRecommended = [
  {
    id: 1,
    name: "Essence Mascara Lash Princess",
    image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    discount: 10,
    price: 8.99,
    oldPrice: 9.99,
    rating: 4.5,
    reviews: 3,
  },
];

const outlineBtn =
  "flex h-12 sm:h-14 items-center justify-center rounded border border-black/50 bg-transparent px-6 sm:px-12 text-sm sm:text-base font-medium leading-6 text-black transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA] cursor-pointer";

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

function WishlistCard({ product, onRemove, onAdd }) {
  const href = `/product/${product.productId ?? product.id}`;

  return (
    <div className="w-full">
      <div className="relative h-[220px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[250px]">
        {product.discount ? (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-2.5 py-1 text-xs leading-[18px] text-[#FAFAFA]">
            -{product.discount}%
          </span>
        ) : null}

        <div className="absolute right-3 top-3 z-10">
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.name} from wishlist`}
            className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-xs transition hover:text-[#DB4444]"
          >
            <TrashIcon />
          </button>
        </div>

        <Link
          href={href}
          className="flex h-[180px] w-full items-center justify-center p-4 sm:h-[209px]"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={190}
            height={180}
            className="h-[150px] w-auto object-contain sm:h-[180px]"
          />
        </Link>

        <button
          type="button"
          onClick={onAdd}
          className="absolute bottom-0 left-0 flex h-[41px] w-full cursor-pointer items-center justify-center gap-2 bg-black text-xs leading-[18px] text-white transition-colors hover:bg-[#DB4444]"
        >
          <CartIcon />
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        <Link href={href} className="line-clamp-1 hover:text-[#DB4444]">
          {product.name}
        </Link>
      </h3>
      <div className="mt-2 flex gap-3 text-base font-medium leading-6">
        <span className="text-[#DB4444]">${product.price}</span>
        {product.oldPrice ? (
          <span className="text-black/50 line-through">${product.oldPrice}</span>
        ) : null}
      </div>
    </div>
  );
}

export default function Wishlist({
  recommended = defaultRecommended,
  seeAllHref = "/products",
}) {
  const { addToCart } = useCart();
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { showToast } = useToast();

  const moveAllToBag = () => {
    if (items.length === 0) return;
    items.forEach((item) => addToCart(item));
    clearWishlist();
    showToast("Moved all wishlist items to your cart!");
  };

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        {/* Wishlist header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-lg leading-[30px] sm:text-xl">
            Wishlist ({items.length})
          </h1>
          <button
            type="button"
            onClick={moveAllToBag}
            disabled={items.length === 0}
            className={`${outlineBtn} disabled:cursor-not-allowed disabled:opacity-40`}
          >
            Move All To Bag
          </button>
        </div>

        {/* Wishlist cards */}
        {items.length === 0 ? (
          <div className="mt-10 rounded border border-black/10 py-14 text-center">
            <p className="text-base text-black/60">
              Your wishlist is empty. Tap the heart icon on any product to save it here.
            </p>
            <Link
              href={seeAllHref}
              className="mt-5 inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white hover:bg-[#E07575]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-[60px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
            {items.map((product) => (
              <WishlistCard
                key={product.id}
                product={product}
                onRemove={() => {
                  removeFromWishlist(product.id);
                  showToast(`Removed ${product.name} from wishlist`, "info");
                }}
                onAdd={() => {
                  addToCart(product);
                  showToast(`Added ${product.name} to cart`);
                }}
              />
            ))}
          </div>
        )}

        {/* Just For You header */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 lg:mt-20">
          <div className="flex items-center gap-4">
            <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
            <h2 className="text-lg leading-[30px] sm:text-xl">Just For You</h2>
          </div>
          <Link href={seeAllHref} className={outlineBtn}>
            See All
          </Link>
        </div>

        {/* Recommended cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-[60px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
