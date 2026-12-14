// Put this file at: src/app/components/dummyjson.js
//
// DummyJSON (free fake API) gives products like:
//   { id, title, price, discountPercentage, rating, thumbnail, images[],
//     reviews[], stock, description, category }
// Our cards / detail page use a slightly different shape, so we convert here.

export const API = "https://dummyjson.com";

export async function getProducts(limit = 30) {
  const res = await fetch(`${API}/products?limit=${limit}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`Failed to load products: ${res.status}`);
  }

  const data = await res.json();
  if (!Array.isArray(data.products)) {
    throw new Error("The products API returned an invalid response.");
  }

  return data.products.map(toCard);
}

// "mens-watches" -> "mens watches"
export const prettySlug = (slug = "") => slug.replace(/-/g, " ");

const round2 = (n) => Number(n.toFixed(2));

// For product cards (shop grid, related items, ...)
export function toCard(p) {
  const discount = Math.round(p.discountPercentage ?? 0);

  return {
    id: p.id,
    name: p.title,
    image: p.thumbnail,
    price: discount ? round2(p.price * (1 - discount / 100)) : p.price,
    oldPrice: discount ? p.price : undefined,
    discount: discount || undefined,
    rating: p.rating ?? 0,
    reviews: p.reviews?.length ?? 0,
    category: p.category,
  };
}

// For the product details page
export function toDetail(p) {
  const card = toCard(p);

  return {
    ...card,
    description: p.description,
    inStock: (p.stock ?? 0) > 0,
    thumbnails: (p.images?.length ? p.images : [p.thumbnail]).slice(0, 4),
    category: { label: prettySlug(p.category), href: `/category/${p.category}` },
    // no colours / sizes in this API, so those rows are hidden automatically
  };
}
