import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { getAllProducts } from "@/lib/supabase/products";
import type { Category } from "@/types";

export const metadata: Metadata = {
  title: "All Teas",
  description: "Browse our full collection of single-origin teas and accessories.",
};

const CATEGORIES: { slug: Category; label: string }[] = [
  { slug: "green", label: "Green Teas" },
  { slug: "oolong", label: "Oolong" },
  { slug: "black", label: "Black Teas" },
  { slug: "herbal", label: "Herbal & Blends" },
  { slug: "accessories", label: "Teaware" },
  { slug: "gifts", label: "Gift Sets" },
];

interface PageProps {
  searchParams: { category?: string };
}

export default function ProductsPage({ searchParams }: PageProps) {
  const all = getAllProducts();
  const activeCategory = searchParams.category as Category | undefined;
  const products = activeCategory
    ? all.filter((p) => p.category === activeCategory)
    : all;

  return (
    <div>
      {/* Page header */}
      <div className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">Collection</p>
          <h1 className="font-serif text-5xl text-ink">
            {activeCategory
              ? CATEGORIES.find((c) => c.slug === activeCategory)?.label ?? "All Teas"
              : "All Teas"}
          </h1>
        </div>

        {/* Category filter strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-0 flex gap-1 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <Link
            href="/products"
            className={`flex-shrink-0 text-sm px-4 py-2.5 border-b-2 transition-colors whitespace-nowrap ${
              !activeCategory
                ? "border-primary text-ink font-medium"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            All
          </Link>
          {CATEGORIES.map(({ slug, label }) => (
            <Link
              key={slug}
              href={`/products?category=${slug}`}
              className={`flex-shrink-0 text-sm px-4 py-2.5 border-b-2 transition-colors whitespace-nowrap ${
                activeCategory === slug
                  ? "border-primary text-ink font-medium"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-muted">{products.length} products</p>
          <select className="text-sm text-muted border border-border rounded px-3 py-1.5 bg-background focus:outline-none focus:border-primary">
            <option>Sort: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>New Arrivals</option>
          </select>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-ink mb-3">Nothing here yet</p>
            <p className="text-muted text-sm mb-6">Check back soon or browse another category.</p>
            <Link href="/products" className="text-sm text-primary underline underline-offset-4">
              View all teas
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
