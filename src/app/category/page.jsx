"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useCart } from "@/app/components/cart/cartcontext";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const defaultWishlist = [
  {
    id: 1,
    name: "Gucci duffle bag",
    image: "/images/bag.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
  },
  {
    id: 2,
    name: "RGB liquid CPU Cooler",
    image: "/images/cooler.png",
    price: 1960,
  },
  {
    id: 3,
    name: "GP11 Shooter USB Gamepad",
    image: "/images/gp11.png",
    price: 550,
  },
  {
    id: 4,
    name: "Quilted Satin Jacket",
    image: "/images/jacket.png",
    price: 750,
  },
];

const defaultRecommended = [
  {
    id: 11,
    name: "ASUS FHD Gaming Laptop",
    image: "/images/laptop.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
    rating: 5,
    reviews: 65,
  },
  {
    id: 12,
    name: "IPS LCD Gaming Monitor",
    image: "/images/monitor.png",
    price: 1160,
    rating: 5,
    reviews: 65,
  },
  {
    id: 13,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/gamepad.png",
    isNew: true,
    price: 560,
    rating: 5,
    reviews: 65,
  },
  {
    id: 14,
    name: "AK-900 Wired Keyboard",
    image: "/images/keyboard.png",
    price: 200,
    rating: 5,
    reviews: 65,
  },
];

const outlineBtn =
  "flex h-14 items-center justify-center rounded border border-black/50 bg-transparent px-12 text-base font-medium leading-6 text-black transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]";

/* ---------- small pieces ---------- */

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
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

function Badge({ product }) {
  if (product.discount) {
    return (
      <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-[#FAFAFA]">
        -{product.discount}%
      </span>
    );
  }
  if (product.isNew) {
    return (
      <span className="absolute left-3 top-3 rounded bg-[#00FF66] px-3 py-1 text-xs leading-[18px] text-[#FAFAFA]">
        NEW
      </span>
    );
  }
  return null;
}

function CardImage({ product, onAdd, children }) {
  return (
    <div className="relative h-[250px] w-[270px] overflow-hidden rounded bg-[#F5F5F5]">
      <Badge product={product} />

      <div className="absolute right-3 top-3 z-10">{children}</div>

      <div className="flex h-[209px] w-full items-center justify-center">
        <Image
          src={product.image}
          alt={product.name}
          width={190}
          height={180}
          className="h-[180px] w-[190px] object-contain"
        />
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="absolute bottom-0 left-0 flex h-[41px] cursor-pointer w-full items-center justify-center gap-2 bg-black text-xs leading-[18px] text-white transition-colors hover:bg-[#DB4444]"
      >
        <CartIcon />
        Add To Cart
      </button>
    </div>
  );
}

function Price({ product }) {
  return (
    <div className="mt-2 flex gap-3 text-base font-medium leading-6">
      <span className="text-[#DB4444]">${product.price}</span>
      {product.oldPrice ? (
        <span className="text-black/50 line-through">${product.oldPrice}</span>
      ) : null}
    </div>
  );
}

/* ---------- cards ---------- */

function WishlistCard({ product, onRemove, onAdd }) {
  return (
    <div className="w-[270px] shrink-0">
      <CardImage product={product} onAdd={onAdd}>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${product.name} from wishlist`}
          className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
        >
          <TrashIcon />
        </button>
      </CardImage>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        {product.name}
      </h3>
      <Price product={product} />
    </div>
  );
}

function RecommendedCard({ product, onAdd }) {
  return (
    <div className="w-[270px] shrink-0">
      <CardImage product={product} onAdd={onAdd}>
        <button
          type="button"
          aria-label={`Quick view ${product.name}`}
          className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:text-[#DB4444]"
        >
          <EyeIcon />
        </button>
      </CardImage>

      <h3 className="mt-4 text-base font-medium leading-6 text-black">
        {product.name}
      </h3>
      <Price product={product} />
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
 * <Wishlist
 *   wishlist={[{ id, name, image, price, oldPrice?, discount? }]}
 *   recommended={[{ id, name, image, price, oldPrice?, discount?, isNew?, rating, reviews }]}
 *   seeAllHref="/shop"
 * />
 */
export default function Wishlist({
  wishlist: initialWishlist = defaultWishlist,
  recommended = defaultRecommended,
  seeAllHref = "/shop",
}) {
  const { addToCart } = useCart();
  const [items, setItems] = useState(initialWishlist);

  const removeItem = (id) =>
    setItems((list) => list.filter((i) => i.id !== id));

  const moveAllToBag = () => {
    items.forEach((item) => addToCart(item));
    setItems([]);
  };

  return (
    <section
      className={`${poppins.className} mt-20 mb-[180px] mx-auto w-full max-w-[1170px] bg-white text-black xl:px-0`}
    >
      <div className="container">
        {/* Wishlist header */}
        <div className="flex h-14 items-center justify-between">
          <h2 className="text-xl leading-[30px]">Wishlist ({items.length})</h2>
          <button type="button" onClick={moveAllToBag} className={outlineBtn}>
            Move All To Bag
          </button>
        </div>

        {/* Wishlist cards */}
        <div className="mt-[60px] grid grid-cols-[repeat(auto-fill,270px)] gap-x-[30px] gap-y-[60px]">
          {items.map((product) => (
            <WishlistCard
              key={product.id}
              product={product}
              onRemove={() => removeItem(product.id)}
              onAdd={() => addToCart(product)}
            />
          ))}
        </div>

        {/* Just For You header */}
        <div className="mt-20 flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-10 w-5 rounded bg-[#DB4444]" />
            <h2 className="text-xl leading-[30px]">Just For You</h2>
          </div>
          <Link href={seeAllHref} className={outlineBtn}>
            See All
          </Link>
        </div>

        {/* Recommended cards */}
        <div className="mt-[60px] grid grid-cols-[repeat(auto-fill,270px)] gap-x-[30px] gap-y-[60px]">
          {recommended.map((product) => (
            <RecommendedCard
              key={product.id}
              product={product}
              onAdd={() => addToCart(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
