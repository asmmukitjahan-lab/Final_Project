// DummyJSON (free fake API) helpers & adapters

export const API = "https://dummyjson.com";

export const CATEGORY_GROUPS = {
  "womens-fashion": {
    label: "Woman's Fashion",
    slugs: [
      "womens-dresses",
      "tops",
      "womens-shoes",
      "womens-bags",
      "womens-watches",
      "womens-jewellery",
    ],
  },
  "mens-fashion": {
    label: "Men's Fashion",
    slugs: ["mens-shirts", "mens-shoes", "mens-watches"],
  },
  electronics: {
    label: "Electronics",
    slugs: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  },
  "home-lifestyle": {
    label: "Home & Lifestyle",
    slugs: ["furniture", "home-decoration", "kitchen-accessories"],
  },
  "sports-outdoor": {
    label: "Sports & Outdoor",
    slugs: ["sports-accessories", "sunglasses"],
  },
  "health-beauty": {
    label: "Health & Beauty",
    slugs: ["beauty", "skin-care", "fragrances"],
  },
  medicine: {
    label: "Wellness & Care",
    slugs: ["skin-care", "beauty"],
  },
  "babys-toys": {
    label: "Lifestyle & Gifts",
    slugs: ["sunglasses", "home-decoration", "sports-accessories"],
  },
};

const round2 = (n) => Number(Number(n).toFixed(2));

// Deterministic color palette for products so "Shop by Color" works cleanly
const PRODUCT_COLORS = [
  { name: "Black", value: "#000000" },
  { name: "Red", value: "#DB4444" },
  { name: "Green", value: "#00FF66" },
  { name: "Blue", value: "#A0BCE0" },
];

export function getProductColors(id = 1) {
  const idx = Number(id) || 1;
  return [
    PRODUCT_COLORS[idx % PRODUCT_COLORS.length],
    PRODUCT_COLORS[(idx + 1) % PRODUCT_COLORS.length],
  ];
}

// "mens-watches" -> "mens watches"
export const prettySlug = (slug = "") =>
  CATEGORY_GROUPS[slug]?.label ?? slug.replace(/-/g, " ");

// For product cards (shop grid, related items, ...)
export function toCard(p) {
  const discount = Math.round(p.discountPercentage ?? 0);

  return {
    id: p.id,
    name: p.title,
    image: p.thumbnail,
    price: discount ? round2(p.price * (1 - discount / 100)) : round2(p.price),
    oldPrice: discount ? round2(p.price) : undefined,
    discount: discount || undefined,
    rating: p.rating ?? 0,
    reviews: p.reviews?.length ?? 0,
    category: p.category,
    description: p.description,
    brand: p.brand,
    stock: p.stock ?? 10,
    colors: getProductColors(p.id),
  };
}

// For the product details page
export function toDetail(p) {
  const card = toCard(p);
  const fashionCategories = new Set([
    "tops",
    "mens-shirts",
    "mens-shoes",
    "womens-dresses",
    "womens-shoes",
  ]);

  return {
    ...card,
    description: p.description,
    inStock: (p.stock ?? 0) > 0,
    stock: p.stock ?? 0,
    brand: p.brand,
    sku: p.sku,
    warrantyInformation: p.warrantyInformation,
    shippingInformation: p.shippingInformation,
    returnPolicy: p.returnPolicy,
    reviewList: Array.isArray(p.reviews) ? p.reviews : [],
    thumbnails: (p.images?.length ? p.images : [p.thumbnail]).slice(0, 4),
    category: { label: prettySlug(p.category), href: `/category/${p.category}` },
    colors: getProductColors(p.id),
    sizes: fashionCategories.has(p.category) ? ["XS", "S", "M", "L", "XL"] : [],
    defaultSize: fashionCategories.has(p.category) ? "M" : undefined,
  };
}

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

export async function getCategories() {
  const res = await fetch(`${API}/products/categories`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`Failed to load categories: ${res.status}`);
  }
  const data = await res.json();
  return data.map((item) =>
    typeof item === "string"
      ? { slug: item, name: item.replace(/-/g, " ") }
      : { slug: item.slug, name: item.name ?? item.slug.replace(/-/g, " ") }
  );
}

export async function fetchCategoryProducts(slug, signal) {
  const group = CATEGORY_GROUPS[slug];
  if (group) {
    const responses = await Promise.all(
      group.slugs.map((s) =>
        fetch(`${API}/products/category/${encodeURIComponent(s)}`, { signal })
      )
    );
    const payloads = await Promise.all(
      responses.map((res) => (res.ok ? res.json() : { products: [] }))
    );
    const merged = payloads.flatMap((d) => d.products ?? []);
    return merged.map(toCard);
  }

  const res = await fetch(`${API}/products/category/${encodeURIComponent(slug)}`, {
    signal,
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  const data = await res.json();
  return (data.products ?? []).map(toCard);
}
