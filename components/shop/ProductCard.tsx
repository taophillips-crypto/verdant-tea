import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  size?: "default" | "large";
}

const CATEGORY_LABEL: Record<string, string> = {
  green: "Green Tea",
  oolong: "Oolong",
  black: "Black Tea",
  herbal: "Herbal",
  accessories: "Teaware",
  gifts: "Gift Set",
};

const PLACEHOLDER_GRADIENT: Record<string, string> = {
  green: "from-green-900/20 via-green-800/10 to-background",
  oolong: "from-amber-900/20 via-amber-800/10 to-background",
  black: "from-stone-900/20 via-stone-800/10 to-background",
  herbal: "from-purple-900/20 via-purple-800/10 to-background",
  accessories: "from-slate-900/20 via-slate-800/10 to-background",
  gifts: "from-rose-900/20 via-rose-800/10 to-background",
};

export default function ProductCard({ product, size = "default" }: ProductCardProps) {
  const lowestPrice = Math.min(...product.weightOptions.map((o) => o.priceInCents));

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      {/* Image */}
      <div className={`relative overflow-hidden rounded-sm bg-border/20 mb-4 ${size === "large" ? "aspect-[3/4]" : "aspect-square"}`}>
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-b ${PLACEHOLDER_GRADIENT[product.category] ?? "from-border to-background"} flex flex-col items-center justify-center gap-3`}>
            <span className="text-5xl opacity-25 select-none">
              {product.category === "accessories" ? "🫖" : "🍵"}
            </span>
          </div>
        )}

        {/* Out-of-stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-xs font-medium tracking-widest uppercase text-muted border border-border px-3 py-1 rounded-full">
              Sold Out
            </span>
          </div>
        )}

        {/* Category tag on hover */}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-[10px] font-medium tracking-widest uppercase bg-background/90 text-muted px-2 py-1 rounded-full backdrop-blur-sm">
            {CATEGORY_LABEL[product.category]}
          </span>
        </div>
      </div>

      {/* Text */}
      <div className="space-y-0.5">
        {product.origin && (
          <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-accent">
            {product.origin}
          </p>
        )}
        <h3 className="font-serif text-ink text-[1.05rem] leading-snug group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-sm text-muted line-clamp-1 leading-snug">{product.description}</p>
        <p className="text-sm text-ink font-medium pt-1">
          {product.inStock ? `From ${formatPrice(lowestPrice)}` : "—"}
        </p>
      </div>
    </Link>
  );
}
