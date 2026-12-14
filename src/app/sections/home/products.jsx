"use client";

import { Inter, Poppins } from "next/font/google";
import Button from "@/app/components/common/commonbutton";
import ProductCard from "@/app/components/common/ProductCard";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

const defaultProducts = [
  {
    id: 1,
    name: "The north coat",
    image: "/images/coat.png",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    name: "Gucci duffle bag",
    image: "/images/bag.png",
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 3,
    name: "RGB liquid CPU Cooler",
    image: "/images/cooler.png",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 4,
    name: "Small BookSelf",
    image: "/images/bookshelf.png",
    price: 360,
    rating: 5,
    reviews: 65,
  },
];

export { ProductCard };

export default function Products({
  label = "This Month",
  title = "Best Selling Products",
  products = defaultProducts,
  showViewAll = true,
  viewAllHref = "/products",
  viewAllText = "View All",
}) {
  return (
    <section className={`${poppins.className} bg-white text-black`}>
      <div className="container pt-12 pb-12 lg:pb-[100px] lg:pt-20">
        {/* Label */}
        <div className="flex items-center gap-4">
          <span className="h-9 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <span className="text-sm font-semibold leading-5 text-[#DB4444] sm:text-base">
            {label}
          </span>
        </div>

        {/* Title + View All */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`${inter.className} text-2xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl sm:leading-[48px]`}
          >
            {title}
          </h2>
          {showViewAll && (
            <Button
              href={viewAllHref}
              className="!px-7 !py-3 text-sm sm:!px-12 sm:!py-4 sm:text-base"
            >
              {viewAllText}
            </Button>
          )}
        </div>

        {/* Products */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-[60px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
