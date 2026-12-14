import { Suspense } from "react";
import Wishlist from "@/app/components/wishlist/wishlist";
import { getProducts } from "@/app/data/dummyjson";

async function WishlistContent() {
  const products = await getProducts(12);
  return <Wishlist recommended={products.slice(8, 12)} seeAllHref="/products" />;
}

export default function WishlistPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center">Loading wishlist...</p>}>
      <WishlistContent />
    </Suspense>
  );
}
