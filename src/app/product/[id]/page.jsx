import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetails from "@/app/components/product/productdetails";
import { API, toCard, toDetail } from "@/app/data/dummyjson";

async function Content({ params }) {
  const { id } = await params;

  const res = await fetch(`${API}/products/${id}`);
  if (!res.ok) notFound();
  const p = await res.json();

  const relatedRes = await fetch(`${API}/products/category/${p.category}`);
  const relatedData = relatedRes.ok ? await relatedRes.json() : { products: [] };
  const related = relatedData.products
    .filter((r) => r.id !== p.id)
    .slice(0, 4)
    .map(toCard);

  return <ProductDetails key={p.id} product={toDetail(p)} related={related} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
      <Content params={params} />
    </Suspense>
  );
}