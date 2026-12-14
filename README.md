# Exclusive Online Store

A Next.js App Router storefront with product, category, product-detail, blog, cart, and wishlist pages.

## Project structure

- `src/app/*/page.jsx` — route entry points; these stay in place to preserve URLs.
- `src/app/components/` — reusable UI grouped by feature (`cart`, `product`, `wishlist`, `layout`, `common`, and others).
- `src/app/sections/home/` — homepage sections.
- `src/app/data/` — API access and data mapping helpers.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Product and blog data

Product listings, product details, categories, and blog posts use the public [DummyJSON](https://dummyjson.com/) API. No API key or environment variable is required. Product data is revalidated hourly on the home page; the shop and category views load data from the API in the browser.

DummyJSON is a demo data service. Cart and wishlist contents are saved in the visitor's browser, and login, signup, checkout, and newsletter forms do not connect to a real account, order, email, or payment backend.

## Validate and deploy

```bash
npm run lint
npm run build
```

Deploy the repository as a Next.js project on [Vercel](https://vercel.com/new). The current demo API integration does not require Vercel environment variables.
