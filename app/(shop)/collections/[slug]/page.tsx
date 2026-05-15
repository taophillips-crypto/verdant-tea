import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { getProductsByCategory } from "@/lib/supabase/products";
import { collectionBySlug, COLLECTIONS } from "@/lib/utils";
import type { Category } from "@/types";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const collection = collectionBySlug(params.slug);
  if (!collection) return {};
  return { title: collection.name, description: collection.description };
}


export default function CollectionPage({ params }: PageProps) {
  const collection = collectionBySlug(params.slug);
  if (!collection) notFound();

  const products = getProductsByCategory(params.slug as Category);

  return (
    <div>
      {/* Hero banner */}
      <div className="relative py-16 lg:py-24 overflow-hidden bg-ink">
        {collection.image && (
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink/90" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">{collection.name}</span>
          </nav>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">Collection</p>
          <h1 className="font-serif text-5xl lg:text-6xl text-white mb-5">{collection.name}</h1>
          <p className="text-white/60 text-base lg:text-lg max-w-xl leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-muted">{products.length} products</p>
          <Link href="/products" className="text-xs text-muted hover:text-ink transition-colors">
            ← All Teas
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-ink mb-3">Coming soon</p>
            <p className="text-muted text-sm">This collection is being curated. Check back shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
