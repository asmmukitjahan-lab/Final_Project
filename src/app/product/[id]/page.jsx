// src/app/product/[id]/page.jsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetails from "@/app/components/productdetails";


async function ProductContent({ params }) {
  const { id } = await params;                        // URL theke id (eta string)

  const product = products.find((p) => String(p.id) === id);
  if (!product) notFound();                           // pawa na gele 404 page dekhabe

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return <ProductDetails key={product.id} product={product} related={related} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}