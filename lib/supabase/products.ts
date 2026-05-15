import type { Product, Category } from "@/types";

const P = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "gyokuro-supreme",
    name: "Gyokuro Supreme",
    description: "Shade-grown for 3 weeks before harvest. Intensely sweet, umami-rich.",
    longDescription:
      "Gyokuro ('Jade Dew') is the pinnacle of Japanese green tea. Our Gyokuro Supreme is shade-grown for three weeks, suppressing photosynthesis and producing a remarkable concentration of L-theanine and chlorophyll. The result is a tea of profound depth — deep marine umami, natural sweetness, and a lingering finish unlike any other.",
    category: "green",
    images: [P(8330245)],
    weightOptions: [
      { grams: 30, priceInCents: 2800 },
      { grams: 60, priceInCents: 5200 },
      { grams: 100, priceInCents: 8000 },
    ],
    inStock: true,
    featured: true,
    origin: "Uji, Kyoto, Japan",
    brewingNotes: "60°C · 2 min · 5g per 100ml",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    slug: "ali-shan-high-mountain-oolong",
    name: "Alishan High Mountain Oolong",
    description: "Grown at 1,500m elevation. Floral, buttery, with a honey finish.",
    longDescription:
      "Taiwan's Alishan range produces some of the world's most prized oolongs. Harvested at 1,500 metres, where cool mists slow leaf development and concentrate flavour, this lightly oxidised oolong delivers a bouquet of orchid and gardenia with a silky, buttery body and a lingering honeyed sweetness.",
    category: "oolong",
    images: [P(5190542)],
    weightOptions: [
      { grams: 30, priceInCents: 2400 },
      { grams: 75, priceInCents: 5400 },
      { grams: 150, priceInCents: 9800 },
    ],
    inStock: true,
    featured: true,
    origin: "Alishan, Chiayi, Taiwan",
    brewingNotes: "85°C · 45 sec · 7g per 150ml · multiple steepings",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "3",
    slug: "ceremonial-matcha",
    name: "Ceremonial Grade Matcha",
    description: "Stone-ground from first-flush tencha. Vivid green, smooth, and sweet.",
    longDescription:
      "Our ceremonial matcha begins life as tencha — shade-grown leaves that are steamed, dried, and de-stemmed before being ground on granite stone mills at 30rpm. The result is a brilliantly green powder with a smooth, sweet body and no bitterness. Ideal for whisking bowl-style.",
    category: "green",
    images: [P(6833705)],
    weightOptions: [
      { grams: 30, priceInCents: 3200 },
      { grams: 60, priceInCents: 5800 },
    ],
    inStock: true,
    featured: true,
    origin: "Nishio, Aichi, Japan",
    brewingNotes: "70°C · 2g per 70ml · whisk vigorously",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "4",
    slug: "darjeeling-first-flush",
    name: "Darjeeling First Flush",
    description: "Spring's first harvest. Light, muscatel, and floral.",
    longDescription:
      "The 'Champagne of teas' — Darjeeling's first flush arrives in March and April, when the leaves are tender and their character most delicate. Expect a bright amber cup with pronounced muscatel grape notes, floral top notes, and a clean, astringent finish.",
    category: "black",
    images: [P(1493080)],
    weightOptions: [
      { grams: 50, priceInCents: 2200 },
      { grams: 100, priceInCents: 4000 },
      { grams: 200, priceInCents: 7200 },
    ],
    inStock: true,
    featured: false,
    origin: "Castleton Estate, Darjeeling, India",
    brewingNotes: "90°C · 3 min · 3g per 200ml",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "5",
    slug: "chamomile-lavender-blend",
    name: "Chamomile & Lavender",
    description: "Calming, floral, and perfect before sleep.",
    longDescription:
      "A gentle evening blend of Egyptian chamomile flowers and Provençal lavender buds. Naturally caffeine-free, this infusion wraps around you like a warm linen blanket.",
    category: "herbal",
    images: [P(23842201)],
    weightOptions: [
      { grams: 40, priceInCents: 1600 },
      { grams: 80, priceInCents: 2800 },
    ],
    inStock: true,
    featured: false,
    origin: "Egypt & France",
    brewingNotes: "95°C · 5 min · 3g per 200ml",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "6",
    slug: "cast-iron-tetsubin",
    name: "Cast Iron Tetsubin",
    description: "Traditional Japanese iron kettle. 600ml. Nanbu ironware.",
    longDescription:
      "Forged by artisans in Iwate Prefecture using a technique unchanged for centuries, our Nanbu Tekki tetsubin lends subtle mineral complexity to every cup. The cast iron retains heat for up to 30 minutes. Comes in matte black with a pine-needle motif.",
    category: "accessories",
    images: [P(29269641)],
    weightOptions: [{ grams: 600, priceInCents: 18500 }],
    inStock: true,
    featured: true,
    origin: "Iwate, Japan",
    brewingNotes: "Hand-wash only. Do not use soap.",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "7",
    slug: "discovery-gift-set",
    name: "Discovery Gift Set",
    description: "Four 30g pouches across our signature categories. A perfect introduction.",
    longDescription:
      "The ideal starting point for any tea journey. Includes 30g each of Gyokuro Supreme, Alishan Oolong, Darjeeling First Flush, and Chamomile & Lavender — presented in a hand-finished hinoki cedar box.",
    category: "gifts",
    images: [P(6079747)],
    weightOptions: [{ grams: 120, priceInCents: 8800 }],
    inStock: true,
    featured: true,
    origin: "Various",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "8",
    slug: "phoenix-dan-cong-oolong",
    name: "Phoenix Dan Cong",
    description: "Single-bush oolong with natural orchid aroma. Highly oxidised.",
    longDescription:
      "Dan Cong means 'single bush' — each tree in Guangdong's Phoenix Mountains is harvested separately, preserving the unique character of each plant. This Honey Orchid varietal is deeply aromatic with notes of lychee, honey, and fresh gardenia.",
    category: "oolong",
    images: [P(6351839)],
    weightOptions: [
      { grams: 25, priceInCents: 2600 },
      { grams: 50, priceInCents: 4800 },
    ],
    inStock: false,
    featured: false,
    origin: "Chaozhou, Guangdong, China",
    brewingNotes: "95°C · 20 sec · 8g per 120ml · gongfu style",
    createdAt: "2024-01-01T00:00:00Z",
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured && p.inStock);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
