import Link from "next/link";
import Image from "next/image";
import type { Collection } from "@/types";

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-border/30 block"
    >
      {collection.image && (
        <Image
          src={collection.image}
          alt={collection.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      )}
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="font-serif text-white text-xl mb-1">{collection.name}</p>
        <p className="text-white/70 text-xs leading-relaxed line-clamp-2">
          {collection.description}
        </p>
        <p className="text-white/60 text-xs mt-3 group-hover:text-white transition-colors">
          Explore →
        </p>
      </div>
    </Link>
  );
}
