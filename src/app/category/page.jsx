import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { CATEGORY_GROUPS, getCategories } from "@/app/data/dummyjson";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

export default async function CategoriesPage() {
  const categories = await getCategories();
  const groupEntries = Object.entries(CATEGORY_GROUPS);

  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-[140px] lg:pt-20`}
    >
      <div className="container">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 text-sm leading-[21px]"
        >
          <Link
            href="/"
            className="text-black/50 transition-colors hover:text-black"
          >
            Home
          </Link>
          <span className="text-black/50">/</span>
          <span className="text-black">Categories</span>
        </nav>

        <div className="mt-8 sm:mt-12">
          <h1
            className={`${inter.className} text-2xl font-semibold tracking-[0.04em] sm:text-4xl`}
          >
            All Categories
          </h1>
          <p className="mt-2 text-sm text-black/60 sm:text-base">
            Explore our curated collections and DummyJSON product categories.
          </p>
        </div>

        {/* Curated collections */}
        <h2 className="mt-10 text-lg font-semibold text-[#DB4444]">
          Featured Collections
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groupEntries.map(([slug, group]) => (
            <Link
              key={slug}
              href={`/category/${slug}`}
              className="flex flex-col justify-between rounded border border-black/20 p-5 transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
            >
              <span className="text-lg font-medium">{group.label}</span>
              <span className="mt-2 text-xs opacity-70">
                {group.slugs.length} sub-categories →
              </span>
            </Link>
          ))}
        </div>

        {/* All DummyJSON categories */}
        <h2 className="mt-12 text-lg font-semibold">Browse All Categories</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex min-h-[96px] items-center justify-center rounded border border-black/20 px-4 text-center text-sm font-medium capitalize transition-colors hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white sm:text-base"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
