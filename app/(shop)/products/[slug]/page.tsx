import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, getAllProducts, getFeaturedProducts } from "@/lib/supabase/products";
import AddToCartButton from "@/components/shop/AddToCartButton";
import ProductCard from "@/components/shop/ProductCard";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

const CATEGORY_LABEL: Record<string, string> = {
  green: "Green Tea", oolong: "Oolong", black: "Black Tea",
  herbal: "Herbal", accessories: "Teaware", gifts: "Gift Set",
};

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getFeaturedProducts()
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-ink transition-colors">All Teas</Link>
          <span>/</span>
          <Link href={`/collections/${product.category}`} className="hover:text-ink transition-colors capitalize">
            {CATEGORY_LABEL[product.category]}
          </Link>
          <span>/</span>
          <span className="text-ink truncate max-w-[180px]">{product.name}</span>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* Image */}
          <div className="sticky top-24">
            <div className="aspect-square relative rounded-sm overflow-hidden bg-border/20">
              {product.images[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className={`w-full h-full flex items-center justify-center bg-gradient-to-b ${
                  product.category === "green" ? "from-green-900/20 to-background" :
                  product.category === "oolong" ? "from-amber-900/20 to-background" :
                  product.category === "black" ? "from-stone-900/20 to-background" :
                  "from-border to-background"
                }`}>
                  <span className="text-[8rem] opacity-10 select-none">
                    {product.category === "accessories" ? "🫖" : "🍵"}
                  </span>
                </div>
              )}

              {/* Origin badge */}
              {product.origin && (
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-center gap-2 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-xs font-medium text-ink">{product.origin}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="py-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent border border-accent/30 bg-accent/5 px-2.5 py-1 rounded-full">
                  {CATEGORY_LABEL[product.category]}
                </span>
                {!product.inStock && (
                  <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted border border-border px-2.5 py-1 rounded-full">
                    Sold Out
                  </span>
                )}
              </div>
              <h1 className="font-serif text-4xl lg:text-5xl text-ink leading-tight mb-3">
                {product.name}
              </h1>
              <p className="text-muted text-base leading-relaxed">{product.description}</p>
            </div>

            {/* Add to cart */}
            <AddToCartButton product={product} />

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Long description */}
            {product.longDescription && (
              <div>
                <h2 className="font-serif text-xl text-ink mb-3">About</h2>
                <p className="text-sm text-muted leading-[1.8]">{product.longDescription}</p>
              </div>
            )}

            {/* Brewing guide */}
            {product.brewingNotes && (
              <div className="rounded-sm border border-primary/20 bg-primary/[0.04] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2C5F2E" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M17 8h1a4 4 0 0 1 0 8h-1"/>
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/>
                    <line x1="6" y1="2" x2="6" y2="4"/>
                    <line x1="10" y1="2" x2="10" y2="4"/>
                    <line x1="14" y1="2" x2="14" y2="4"/>
                  </svg>
                  <h3 className="text-sm font-medium text-primary">Brewing Guide</h3>
                </div>
                <p className="font-mono text-sm text-ink">{product.brewingNotes}</p>
              </div>
            )}

            {/* Meta */}
            <div className="grid grid-cols-2 gap-3 text-sm pt-2">
              {[
                { label: "Category", value: CATEGORY_LABEL[product.category] },
                { label: "Origin", value: product.origin ?? "—" },
                { label: "Availability", value: product.inStock ? "In Stock" : "Sold Out" },
                { label: "Format", value: "Loose Leaf" },
              ].map(({ label, value }) => (
                <div key={label} className="border-t border-border pt-3">
                  <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted mb-0.5">{label}</p>
                  <p className="text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="border-t border-border py-16 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl text-ink mb-8">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
