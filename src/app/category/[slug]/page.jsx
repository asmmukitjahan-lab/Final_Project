// src/app/category/[slug]/page.jsx
import { Suspense } from "react";
import CategoryProducts from "@/app/components/product/categoryproducts";

async function Content({ params }) {
  const { slug } = await params;
  return <CategoryProducts key={slug} slug={slug} />;
}

export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={null}>
      <Content params={params} />
    </Suspense>
  );
}