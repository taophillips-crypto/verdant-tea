import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Collection } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) return `${grams / 1000}kg`;
  return `${grams}g`;
}

const P = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const COLLECTIONS: Collection[] = [
  {
    slug: "green",
    name: "Green Teas",
    description:
      "Delicate, grassy, and alive with antioxidants. Gyokuro, Sencha, and shade-grown Matcha sourced from Japan's finest gardens.",
    image: P(5168515),
  },
  {
    slug: "oolong",
    name: "Oolong Teas",
    description:
      "Complex, aromatic, and endlessly nuanced. Rolled and twisted leaves from Taiwan and Fujian province.",
    image: P(8329983),
  },
  {
    slug: "black",
    name: "Black Teas",
    description:
      "Bold, warming, and full-bodied. Single-estate Darjeelings, Assams, and rare Chinese reds.",
    image: P(3960400),
  },
  {
    slug: "herbal",
    name: "Herbal & Blends",
    description:
      "Caffeine-free botanicals and artisan blends for every time of day.",
    image: P(9252468),
  },
  {
    slug: "accessories",
    name: "Accessories",
    description:
      "Kyusus, gaiwans, cast iron tetsubin, and everything needed for the perfect brew.",
    image: P(8748524),
  },
  {
    slug: "gifts",
    name: "Gift Sets",
    description:
      "Curated collections thoughtfully packaged for the tea lover in your life.",
    image: P(7368140),
  },
];

export function collectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
