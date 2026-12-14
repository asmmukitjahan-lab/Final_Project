import { Suspense } from "react";
import ProductDetails from "@/app/components/product/productdetails";
import { API, toCard, toDetail } from "@/app/data/dummyjson";

async function FeaturedProductContent() {
  const res = await fetch(`${API}/products/1`, { next: { revalidate: 3600 } });
  if (!res.ok) {
    return <ProductDetails />;
  }
  const p = await res.json();
  const relatedRes = await fetch(`${API}/products/category/${p.category}`, {
    next: { revalidate: 3600 },
  });
  const relatedData = relatedRes.ok
    ? await relatedRes.json()
    : { products: [] };
  const related = (relatedData.products ?? [])
    .filter((r) => r.id !== p.id)
    .slice(0, 4)
    .map(toCard);

  return <ProductDetails product={toDetail(p)} related={related} />;
}

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
      <FeaturedProductContent />
    </Suspense>
  );
}
